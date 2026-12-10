import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import {
  INewsItem,
  IQuickLinkItem,
  ICalendarEventItem,
  IDocumentLibraryItem,
  IFAQItem,
  ITaskItem,
  IAnnouncementItem,
  IPollItem,
  IImpactKPIItem,
  ICountdownEvent,
  ICurrentUserProfile
} from '../models/IIntranetModels';

export class SharePointService {
  private _context: WebPartContext;
  private _siteUrl: string;

  constructor(context: WebPartContext) {
    this._context = context;
    this._siteUrl = context.pageContext.web.absoluteUrl;
  }

  public getCurrentUser(): ICurrentUserProfile {
    const user = this._context.pageContext.user;
    return {
      displayName: user.displayName || 'Team Member',
      email: user.email || '',
      photoUrl: `${this._siteUrl}/_layouts/15/userphoto.aspx?size=L&accountname=${encodeURIComponent(user.email)}`
    };
  }

  // --- 1. News (Supports Current Site, Target Site URL, and Modern Site Pages News) ---
  public async getNews(
    top: number = 4,
    sourceSiteUrl?: string,
    sourceType: 'auto' | 'sitePages' | 'customList' = 'auto'
  ): Promise<INewsItem[]> {
    const targetSite = (sourceSiteUrl && sourceSiteUrl.trim().length > 0)
      ? sourceSiteUrl.trim().replace(/\/$/, '')
      : this._siteUrl;

    // A. Query native SharePoint Modern Site Pages News (PromotedState eq 2)
    if (sourceType === 'auto' || sourceType === 'sitePages') {
      try {
        const nativeEndpoint = `${targetSite}/_api/web/lists/getbytitle('Site Pages')/items?$filter=PromotedState eq 2&$select=Id,Title,Description,BannerImageUrl,FirstPublishedDate,Modified,FileRef,Author/Title&$expand=Author&$top=${top}&$orderby=FirstPublishedDate desc`;
        const response: SPHttpClientResponse = await this._context.spHttpClient.get(
          nativeEndpoint,
          SPHttpClient.configurations.v1
        );

        if (response.ok) {
          const json = await response.json();
          if (json.value && json.value.length > 0) {
            return json.value.map((item: any, idx: number) => {
              let banner = '';
              if (item.BannerImageUrl) {
                banner = typeof item.BannerImageUrl === 'string'
                  ? item.BannerImageUrl
                  : (item.BannerImageUrl.Url || '');
              }
              if (!banner) {
                banner = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80';
              }

              const articleUrl = item.FileRef
                ? (item.FileRef.startsWith('http') ? item.FileRef : `${window.location.origin}${item.FileRef}`)
                : '#';

              const authorName = item.Author ? item.Author.Title : 'Editorial Team';

              return {
                id: item.Id,
                title: item.Title || 'Site News Update',
                category: authorName,
                summary: item.Description || '',
                articleUrl,
                imageUrl: banner,
                publishDate: this._formatDate(item.FirstPublishedDate || item.Modified),
                likesCount: 15 + idx * 8,
                commentsCount: 2 + idx * 3,
                isFeatured: idx === 0
              };
            });
          }
        }
      } catch {
        // Fall through to custom list
      }
    }

    // B. Query custom Intranet_News list
    if (sourceType === 'auto' || sourceType === 'customList') {
      try {
        const listTitle = 'Intranet_News';
        const endpoint = `${targetSite}/_api/web/lists/getbytitle('${listTitle}')/items?$select=Id,Title,Category,Summary,ArticleUrl,ImageUrl,PublishDate,LikesCount,CommentsCount,IsFeatured&$top=${top}&$orderby=PublishDate desc`;

        const response: SPHttpClientResponse = await this._context.spHttpClient.get(
          endpoint,
          SPHttpClient.configurations.v1
        );

        if (response.ok) {
          const json = await response.json();
          if (json.value && json.value.length > 0) {
            return json.value.map((item: any) => ({
              id: item.Id,
              title: item.Title || 'Company News Update',
              category: item.Category || 'Company News',
              summary: item.Summary || '',
              articleUrl: item.ArticleUrl ? (item.ArticleUrl.Url || item.ArticleUrl) : '#',
              imageUrl: item.ImageUrl ? (item.ImageUrl.Url || item.ImageUrl) : 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80',
              publishDate: this._formatDate(item.PublishDate),
              likesCount: item.LikesCount || 0,
              commentsCount: item.CommentsCount || 0,
              isFeatured: !!item.IsFeatured
            }));
          }
        }
      } catch {
        return [];
      }
    }

    return [];
  }

  // --- 2. Quick Links ---
  public async getQuickLinks(): Promise<IQuickLinkItem[]> {
    const listTitle = 'Intranet_QuickLinks';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$select=Id,Title,Url,IconName,Target,Order0&$orderby=Order0 asc`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return [];
      }

      const json = await response.json();
      return (json.value || []).map((item: any) => ({
        id: item.Id,
        title: item.Title,
        url: item.Url ? (item.Url.Url || item.Url) : '#',
        iconName: item.IconName || 'Link',
        target: item.Target || '_blank',
        order: item.Order0 || 0
      }));
    } catch {
      return [];
    }
  }

  // --- 3. Events Calendar ---
  public async getEvents(top: number = 3): Promise<ICalendarEventItem[]> {
    const listTitle = 'Intranet_Events';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$select=Id,Title,EventDate,EndDate,Location,Category,ImageUrl,EventUrl&$top=${top}&$orderby=EventDate asc`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return [];
      }

      const json = await response.json();
      return (json.value || []).map((item: any) => {
        const d = new Date(item.EventDate);
        const endD = item.EndDate ? new Date(item.EndDate) : null;
        const timeRange = endD
          ? `${this._formatTime(d)} - ${this._formatTime(endD)}`
          : this._formatTime(d);

        return {
          id: item.Id,
          title: item.Title,
          eventDate: item.EventDate,
          endDate: item.EndDate,
          timeRange,
          location: item.Location || 'Auditorium / Online',
          category: item.Category || 'Meeting',
          imageUrl: item.ImageUrl ? (item.ImageUrl.Url || item.ImageUrl) : undefined,
          eventUrl: item.EventUrl ? (item.EventUrl.Url || item.EventUrl) : '#',
          month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
          dayNumber: d.getDate() < 10 ? '0' + d.getDate() : '' + d.getDate(),
          dayOfWeek: d.toLocaleString('en-US', { weekday: 'short' })
        };
      });
    } catch {
      return [];
    }
  }

  // --- 4. Document Libraries ---
  public async getDocumentLibraries(): Promise<IDocumentLibraryItem[]> {
    const endpoint = `${this._siteUrl}/_api/web/lists?$filter=BaseTemplate eq 101 and Hidden eq false&$select=Id,Title,ItemCount,LastItemModifiedDate,DefaultViewUrl&$top=5`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return [];
      }

      const json = await response.json();
      return (json.value || []).map((lib: any) => ({
        id: lib.Id,
        title: lib.Title,
        url: lib.DefaultViewUrl ? `${this._siteUrl}${lib.DefaultViewUrl}` : `${this._siteUrl}/${lib.Title}`,
        itemCount: lib.ItemCount || 0,
        modifiedTime: this._formatRelativeTime(lib.LastItemModifiedDate),
        iconName: 'Folder'
      }));
    } catch {
      return [];
    }
  }

  // --- 5. FAQs / Helpdesk ---
  public async getFAQs(): Promise<IFAQItem[]> {
    const listTitle = 'Intranet_FAQs';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$select=Id,Title,Answer,Category,Order0&$orderby=Order0 asc`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return [];
      }

      const json = await response.json();
      return (json.value || []).map((item: any) => ({
        id: item.Id,
        question: item.Title,
        answer: item.Answer || '',
        category: item.Category || 'General',
        order: item.Order0 || 0
      }));
    } catch {
      return [];
    }
  }

  // --- 6. My Tasks ---
  public async getTasks(): Promise<ITaskItem[]> {
    const listTitle = 'Intranet_Tasks';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$select=Id,Title,DueDate,IsCompleted,Priority&$top=6&$orderby=DueDate asc`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return [];
      }

      const json = await response.json();
      return (json.value || []).map((item: any) => {
        const dueDate = new Date(item.DueDate);
        const today = new Date();
        const isToday = dueDate.toDateString() === today.toDateString();
        const tomorrow = new Date();
        tomorrow.setDate(today.getDate() + 1);
        const isTomorrow = dueDate.toDateString() === tomorrow.toDateString();

        let dueLabel = dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        if (isToday) dueLabel = 'Due Today';
        else if (isTomorrow) dueLabel = 'Due Tomorrow';
        else dueLabel = `Due ${dueLabel}`;

        return {
          id: item.Id,
          title: item.Title,
          dueDate: item.DueDate,
          dueLabel,
          isDueToday: isToday,
          isCompleted: !!item.IsCompleted,
          priority: item.Priority || 'Normal'
        };
      });
    } catch {
      return [];
    }
  }

  public async toggleTaskCompletion(taskId: string | number, isCompleted: boolean): Promise<boolean> {
    const listTitle = 'Intranet_Tasks';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items(${taskId})`;

    try {
      const response = await this._context.spHttpClient.post(
        endpoint,
        SPHttpClient.configurations.v1,
        {
          headers: {
            'X-HTTP-Method': 'MERGE',
            'IF-MATCH': '*'
          },
          body: JSON.stringify({ IsCompleted: isCompleted })
        }
      );
      return response.ok;
    } catch {
      return false;
    }
  }

  // --- 7. Announcements ---
  public async getAnnouncements(): Promise<IAnnouncementItem[]> {
    const listTitle = 'Intranet_Announcements';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$select=Id,Title,Department,Details,IconType,AnnouncementDate&$top=4&$orderby=AnnouncementDate desc`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return [];
      }

      const json = await response.json();
      return (json.value || []).map((item: any) => ({
        id: item.Id,
        title: item.Title,
        department: item.Department || 'Corporate',
        details: item.Details || '',
        timeAgo: this._formatRelativeTime(item.AnnouncementDate),
        iconType: item.IconType || 'Megaphone'
      }));
    } catch {
      return [];
    }
  }

  // --- 8. Quick Poll ---
  public async getActivePoll(): Promise<IPollItem | undefined> {
    const listTitle = 'Intranet_Polls';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$filter=IsActive eq 1&$top=1`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return undefined;
      }

      const json = await response.json();
      if (!json.value || json.value.length === 0) {
        return undefined;
      }

      const poll = json.value[0];
      let parsedOptions: any[] = [];
      try {
        parsedOptions = typeof poll.Options === 'string' ? JSON.parse(poll.Options) : poll.Options;
      } catch {
        parsedOptions = (poll.Options || 'On-site;Hybrid;Remote')
          .split(';')
          .map((text: string, idx: number) => ({ id: `opt_${idx}`, text: text.trim(), votes: 0 }));
      }

      const totalVotes = parsedOptions.reduce((acc: number, curr: any) => acc + (curr.votes || 0), 0);

      return {
        id: poll.Id,
        question: poll.Question || poll.Title || "What's your preferred work model?",
        options: parsedOptions,
        totalVotes,
        isActive: !!poll.IsActive
      };
    } catch {
      return undefined;
    }
  }

  // --- 9. Countdown Event ---
  public async getCountdownEvent(): Promise<ICountdownEvent | undefined> {
    const listTitle = 'Intranet_Countdowns';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$top=1&$orderby=TargetDate asc`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return undefined;
      }

      const json = await response.json();
      if (!json.value || json.value.length === 0) {
        return undefined;
      }

      const item = json.value[0];
      return {
        title: item.Title || 'Annual Company Summit',
        targetDate: item.TargetDate || new Date(Date.now() + 23 * 86400000 + 13 * 3600000).toISOString(),
        actionText: item.ActionText || 'Save the Date',
        actionUrl: item.ActionUrl ? (item.ActionUrl.Url || item.ActionUrl) : '#',
        backgroundImageUrl: item.BackgroundImageUrl ? (item.BackgroundImageUrl.Url || item.BackgroundImageUrl) : undefined
      };
    } catch {
      return undefined;
    }
  }

  // --- 10. Impact KPIs ---
  public async getKPIs(): Promise<IImpactKPIItem[]> {
    const listTitle = 'Intranet_KPIs';
    const endpoint = `${this._siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items?$select=Id,Title,MetricValue,IconName,Order0&$orderby=Order0 asc`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        endpoint,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        return [];
      }

      const json = await response.json();
      return (json.value || []).map((item: any) => ({
        id: item.Id,
        label: item.Title,
        value: item.MetricValue || '0',
        iconName: item.IconName || 'Group'
      }));
    } catch {
      return [];
    }
  }

  // --- Helpers ---
  private _formatDate(dateStr?: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  private _formatTime(d: Date): string {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  }

  private _formatRelativeTime(dateStr?: string): string {
    if (!dateStr) return 'Recently';
    const diffMs = Date.now() - new Date(dateStr).getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return '1d ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}
