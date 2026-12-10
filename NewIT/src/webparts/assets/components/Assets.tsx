import * as React from 'react';
import { Spinner, SpinnerSize } from '@fluentui/react/lib/Spinner';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './Assets.module.scss';
import { IAssetsProps } from './IAssetsProps';
import { SharePointService } from '../services/SharePointService';
import { GraphService } from '../services/GraphService';
import { MockDataService } from '../services/MockDataService';
import {
  INewsItem,
  IQuickLinkItem,
  ICalendarEventItem,
  IDocumentLibraryItem,
  IOrgChartNode,
  ICountdownEvent,
  IFAQItem,
  ITaskItem,
  IAnnouncementItem,
  IPollItem,
  IImpactKPIItem,
  ICurrentUserProfile
} from '../models/IIntranetModels';

// Child components
import { GlobalHeader } from './Header/GlobalHeader';
import { LeftSidebar } from './Sidebar/LeftSidebar';
import { HeroBanner } from './HeroBanner/HeroBanner';
import { NewsCard } from './News/NewsCard';
import { QuickLinksCard } from './QuickLinks/QuickLinksCard';
import { M365AppsCard } from './M365Apps/M365AppsCard';
import { EventsCalendarCard } from './EventsCalendar/EventsCalendarCard';
import { DocumentLibrariesCard } from './DocumentLibraries/DocumentLibrariesCard';
import { OrgChartCard } from './OrgChart/OrgChartCard';
import { CountdownCard } from './Countdown/CountdownCard';
import { FAQCard } from './FAQHelpdesk/FAQCard';
import { MyTasksCard } from './MyTasks/MyTasksCard';
import { AnnouncementsCard } from './Announcements/AnnouncementsCard';
import { QuickPollCard } from './QuickPoll/QuickPollCard';
import { ImpactKPIsCard } from './ImpactKPIs/ImpactKPIsCard';
import { CultureBannerCard } from './CultureBanner/CultureBannerCard';
import { DedicatedView } from './Views/DedicatedView';
import { PermissionService, IUserPermissions } from '../services/PermissionService';

interface IAssetsState {
  loading: boolean;
  currentUser: ICurrentUserProfile;
  userPermissions: IUserPermissions;
  news: INewsItem[];
  quickLinks: IQuickLinkItem[];
  events: ICalendarEventItem[];
  documentLibraries: IDocumentLibraryItem[];
  orgChart: IOrgChartNode;
  countdownEvent?: ICountdownEvent;
  faqs: IFAQItem[];
  tasks: ITaskItem[];
  announcements: IAnnouncementItem[];
  poll?: IPollItem;
  kpis: IImpactKPIItem[];
  currentRoute: string;
  listStatus: { [key: string]: boolean };
  showStatusDrawer: boolean;
}

export default class Assets extends React.Component<IAssetsProps, IAssetsState> {
  private _spService: SharePointService;
  private _graphService: GraphService;

  constructor(props: IAssetsProps) {
    super(props);

    this._spService = new SharePointService(props.context);
    this._graphService = new GraphService(props.context);

    this.state = {
      loading: true,
      currentUser: this._spService.getCurrentUser(),
      userPermissions: PermissionService.getUserPermissions(props.context),
      news: [],
      quickLinks: [],
      events: [],
      documentLibraries: [],
      orgChart: MockDataService.getOrgChart(),
      countdownEvent: undefined,
      faqs: [],
      tasks: [],
      announcements: [],
      poll: undefined,
      kpis: [],
      currentRoute: this._getRouteFromHash(),
      listStatus: {},
      showStatusDrawer: false
    };
  }

  public async componentDidMount(): Promise<void> {
    window.addEventListener('hashchange', this._onHashChange);
    await this._loadData();
  }

  public componentDidUpdate(prevProps: IAssetsProps): void {
    if (
      prevProps.newsSourceSiteUrl !== this.props.newsSourceSiteUrl ||
      prevProps.newsSourceType !== this.props.newsSourceType ||
      prevProps.strictSharePointOnly !== this.props.strictSharePointOnly ||
      prevProps.showPreviewWhenEmpty !== this.props.showPreviewWhenEmpty
    ) {
      void this._loadData();
    }
  }

  public componentWillUnmount(): void {
    window.removeEventListener('hashchange', this._onHashChange);
  }

  private _getRouteFromHash(): string {
    const rawHash = window.location.hash || '';
    const clean = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
    return clean || 'home';
  }

  private _onHashChange = (): void => {
    this.setState({ currentRoute: this._getRouteFromHash() });
  };

  private _navigateToRoute = (route: string): void => {
    const target = route.toLowerCase().replace(/^#\/?/, '');
    window.location.hash = `#/${target}`;
    this.setState({ currentRoute: target });
  };

  private async _loadData(): Promise<void> {
    this.setState({ loading: true });

    try {
      // 1. Current user profile via Graph / SharePoint
      const userProfile = await this._graphService.getUserProfile();

      // 2. Load all SharePoint list data concurrently
      const [
        spNews,
        spQuickLinks,
        spEvents,
        spDocLibs,
        spFAQs,
        spTasks,
        spAnnouncements,
        spPoll,
        spCountdown,
        spKPIs,
        graphOrg
      ] = await Promise.all([
        this._spService.getNews(
          4,
          this.props.newsSourceSiteUrl,
          this.props.newsSourceType
        ),
        this._spService.getQuickLinks(),
        this._spService.getEvents(),
        this._spService.getDocumentLibraries(),
        this._spService.getFAQs(),
        this._spService.getTasks(),
        this._spService.getAnnouncements(),
        this._spService.getActivePoll(),
        this._spService.getCountdownEvent(),
        this._spService.getKPIs(),
        this._graphService.getOrgChart()
      ]);

      const listStatus: { [key: string]: boolean } = {
        Intranet_News: spNews.length > 0,
        Intranet_QuickLinks: spQuickLinks.length > 0,
        Intranet_Events: spEvents.length > 0,
        DocumentLibraries: spDocLibs.length > 0,
        Intranet_FAQs: spFAQs.length > 0,
        Intranet_Tasks: spTasks.length > 0,
        Intranet_Announcements: spAnnouncements.length > 0,
        Intranet_Polls: !!spPoll,
        Intranet_Countdowns: !!spCountdown,
        Intranet_KPIs: spKPIs.length > 0
      };

      const fallback = this.props.showPreviewWhenEmpty !== false;

      const finalNews = spNews.length > 0 ? spNews : (fallback ? MockDataService.getNews() : []);
      const finalQuickLinks = spQuickLinks.length > 0 ? spQuickLinks : (fallback ? MockDataService.getQuickLinks() : []);
      const finalEvents = spEvents.length > 0 ? spEvents : (fallback ? MockDataService.getEvents() : []);
      const finalDocLibs = spDocLibs.length > 0 ? spDocLibs : (fallback ? MockDataService.getDocumentLibraries() : []);
      const finalFAQs = spFAQs.length > 0 ? spFAQs : (fallback ? MockDataService.getFAQs() : []);
      const finalTasks = spTasks.length > 0 ? spTasks : (fallback ? MockDataService.getTasks() : []);
      const finalAnnouncements = spAnnouncements.length > 0 ? spAnnouncements : (fallback ? MockDataService.getAnnouncements() : []);
      const finalPoll = spPoll || (fallback ? MockDataService.getPoll() : undefined);
      const finalCountdown = spCountdown || (fallback ? MockDataService.getCountdownEvent() : undefined);
      const finalKPIs = spKPIs.length > 0 ? spKPIs : (fallback ? MockDataService.getKPIs() : []);

      this.setState({
        loading: false,
        currentUser: userProfile,
        news: finalNews,
        quickLinks: finalQuickLinks,
        events: finalEvents,
        documentLibraries: finalDocLibs,
        orgChart: graphOrg,
        countdownEvent: finalCountdown,
        faqs: finalFAQs,
        tasks: finalTasks,
        announcements: finalAnnouncements,
        poll: finalPoll,
        kpis: finalKPIs,
        listStatus
      });
    } catch {
      this.setState({ loading: false });
    }
  }

  private _handleTaskToggle = async (taskId: string | number, isCompleted: boolean): Promise<void> => {
    await this._spService.toggleTaskCompletion(taskId, isCompleted);
    this.setState((prev) => ({
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, isCompleted } : t))
    }));
  };

  private _toggleStatusDrawer = (): void => {
    this.setState((prev) => ({ showStatusDrawer: !prev.showStatusDrawer }));
  };

  public render(): React.ReactElement {
    const { loading, currentUser, listStatus, showStatusDrawer, currentRoute, userPermissions } = this.state;
    const {
      siteTitle = 'Contoso',
      bannerImage,
      customGreeting,
      customSubtitle,
      weatherLocation = 'New York, USA',
      helpdeskUrl = '#',
      showLeftSidebar = true,
      showGlobalHeader = true,
      showAdminDiagnostics = false
    } = this.props;

    if (loading) {
      return (
        <div className={styles.loadingContainer}>
          <Spinner size={SpinnerSize.large} label="Loading Corporate Intranet Homepage..." />
        </div>
      );
    }

    const connectedListsCount = Object.keys(listStatus).filter((k) => listStatus[k]).length;
    const totalListsCount = Object.keys(listStatus).length;
    const isHomeRoute = !currentRoute || currentRoute === 'home';

    return (
      <div className={styles.intranetApp}>
        {/* 1. Global SharePoint / Brand Header with Hash Navigation */}
        {showGlobalHeader && (
          <GlobalHeader
            currentUser={currentUser}
            siteTitle={siteTitle}
            activeRoute={currentRoute}
            onRouteChange={this._navigateToRoute}
            onSearch={(query) => {
              console.log('Search query:', query);
              this._navigateToRoute(`news`);
            }}
          />
        )}

        {/* 2. Main Body: Left Sidebar + Central Dashboard / Dedicated View */}
        <div className={styles.bodyWrapper}>
          {showLeftSidebar && (
            <LeftSidebar
              activeRoute={currentRoute}
              onRouteChange={this._navigateToRoute}
              siteUrl={this.props.context.pageContext.web.absoluteUrl}
              canEdit={userPermissions.canManageWeb || userPermissions.canEditItems}
            />
          )}

          <main className={styles.mainCanvas}>
            {/* Optional Status Pill for Site Admins (Only visible to Owners/Admins) */}
            {showAdminDiagnostics && (userPermissions.canManageWeb || userPermissions.isSiteAdmin) && (
              <div className={styles.adminStatusPillRow}>
                <button
                  type="button"
                  className={styles.statusPillBtn}
                  onClick={this._toggleStatusDrawer}
                  title="Click to inspect SharePoint List connectivity (Admin Only)"
                >
                  <span className={styles.pillPulse} />
                  <span>
                    SharePoint Connectivity: {connectedListsCount}/{totalListsCount} Lists Active
                  </span>
                  <span className={styles.routeBadge}>Route: #{currentRoute}</span>
                  <Icon iconName={showStatusDrawer ? 'ChevronUp' : 'ChevronDown'} />
                </button>
              </div>
            )}

            {/* Expandable SharePoint Connectivity Drawer */}
            {showStatusDrawer && (
              <div className={styles.statusDrawer}>
                <div className={styles.drawerHeader}>
                  <div className={styles.drawerTitleGroup}>
                    <Icon iconName="SharePointLogo" className={styles.spLogo} />
                    <strong>Live SharePoint Online Lists Connection Status</strong>
                  </div>
                  <button
                    type="button"
                    className={styles.closeDrawerBtn}
                    onClick={this._toggleStatusDrawer}
                  >
                    <Icon iconName="Cancel" />
                  </button>
                </div>
                <div className={styles.statusGrid}>
                  {Object.keys(listStatus).map((name) => (
                    <div key={name} className={styles.statusBadgeItem}>
                      <Icon
                        iconName={listStatus[name] ? 'CheckMark' : 'Warning'}
                        className={listStatus[name] ? styles.iconGreen : styles.iconAmber}
                      />
                      <span className={styles.statusListName}>{name}</span>
                      <span className={listStatus[name] ? styles.labelLive : styles.labelFallback}>
                        {listStatus[name] ? 'Connected' : 'Using Seed/Empty'}
                      </span>
                    </div>
                  ))}
                </div>
                <p className={styles.drawerHelp}>
                  To connect all lists live to your SharePoint site, run the automated{' '}
                  <code>Provision-IntranetLists.ps1</code> script included in this project.
                </p>
              </div>
            )}

            {/* CONDITIONAL RENDERING BASED ON HASH ROUTE */}
            {isHomeRoute ? (
              <>
                {/* 3. Hero Banner with Welcome, Clock, & Weather */}
                <HeroBanner
                  currentUser={currentUser}
                  bannerImage={bannerImage}
                  customGreeting={customGreeting}
                  customSubtitle={customSubtitle}
                  weatherLocation={weatherLocation}
                />

                {/* 4. Dashboard Grid Row 1: News, Quick Links, M365 Apps, Events */}
                <div className={styles.gridRow4}>
                  <div className={styles.col}>
                    <NewsCard
                      news={this.state.news}
                      onSeeAll={() => this._navigateToRoute('news')}
                    />
                  </div>
                  <div className={styles.col}>
                    <QuickLinksCard
                      links={this.state.quickLinks}
                      onSeeAll={() => this._navigateToRoute('resources')}
                    />
                  </div>
                  <div className={styles.col}>
                    <M365AppsCard
                      onSeeAll={() => this._navigateToRoute('tools')}
                    />
                  </div>
                  <div className={styles.col}>
                    <EventsCalendarCard
                      events={this.state.events}
                      onSeeAll={() => this._navigateToRoute('calendar')}
                      onViewAll={() => this._navigateToRoute('calendar')}
                    />
                  </div>
                </div>

                {/* 5. Dashboard Grid Row 2: Document Libraries, Org Chart, Countdown, FAQs */}
                <div className={styles.gridRow4}>
                  <div className={styles.col}>
                    <DocumentLibrariesCard
                      libraries={this.state.documentLibraries}
                      onSeeAll={() => this._navigateToRoute('documents')}
                      onViewAll={() => this._navigateToRoute('documents')}
                    />
                  </div>
                  <div className={styles.col}>
                    <OrgChartCard
                      rootNode={this.state.orgChart}
                      onViewOrgChart={() => this._navigateToRoute('orgchart')}
                    />
                  </div>
                  <div className={styles.col}>
                    <CountdownCard countdownEvent={this.state.countdownEvent} />
                  </div>
                  <div className={styles.col}>
                    <FAQCard
                      faqs={this.state.faqs}
                      helpdeskUrl={helpdeskUrl}
                      onSeeAll={() => this._navigateToRoute('faqs')}
                    />
                  </div>
                </div>

                {/* 6. Dashboard Grid Row 3: My Tasks, Announcements, Quick Poll, Impact & Culture Banner */}
                <div className={styles.gridRow5}>
                  <div className={styles.colTask}>
                    <MyTasksCard
                      tasks={this.state.tasks}
                      onTaskToggle={this._handleTaskToggle}
                      onSeeAll={() => this._navigateToRoute('tasks')}
                      canEdit={userPermissions.canEditItems}
                    />
                  </div>
                  <div className={styles.colAnnouncement}>
                    <AnnouncementsCard
                      announcements={this.state.announcements}
                      onSeeAll={() => this._navigateToRoute('announcements')}
                    />
                  </div>
                  <div className={styles.colPoll}>
                    <QuickPollCard
                      poll={this.state.poll}
                      onSeeAll={() => this._navigateToRoute('polls')}
                    />
                  </div>
                  <div className={styles.colImpact}>
                    <ImpactKPIsCard kpis={this.state.kpis} />
                  </div>
                  <div className={styles.colCulture}>
                    <CultureBannerCard actionUrl="#/culture" />
                  </div>
                </div>
              </>
            ) : (
              /* DEDICATED VIEW FOR HASH ROUTE (e.g. #/news, #/tasks, #/calendar, #/documents, #/orgchart, #/faqs) */
              <DedicatedView
                route={currentRoute}
                currentUser={currentUser}
                news={this.state.news}
                events={this.state.events}
                documentLibraries={this.state.documentLibraries}
                orgChart={this.state.orgChart}
                faqs={this.state.faqs}
                tasks={this.state.tasks}
                announcements={this.state.announcements}
                poll={this.state.poll}
                siteUrl={this.props.context.pageContext.web.absoluteUrl}
                onNavigateHome={() => this._navigateToRoute('home')}
                onTaskToggle={this._handleTaskToggle}
                userPermissions={userPermissions}
              />
            )}
          </main>
        </div>
      </div>
    );
  }
}
