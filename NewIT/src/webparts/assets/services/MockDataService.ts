import {
  INewsItem,
  IQuickLinkItem,
  IM365AppItem,
  ICalendarEventItem,
  IDocumentLibraryItem,
  IOrgChartNode,
  ICountdownEvent,
  IFAQItem,
  ITaskItem,
  IAnnouncementItem,
  IPollItem,
  IImpactKPIItem
} from '../models/IIntranetModels';

export class MockDataService {
  public static getNews(): INewsItem[] {
    return [
      {
        id: 'news-1',
        title: 'Contoso Wins Innovation Excellence Award 2025',
        category: 'Company News',
        summary: 'Recognized for pioneering digital workplace solutions across global offices.',
        articleUrl: '#',
        imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80',
        publishDate: 'Apr 25, 2025',
        likesCount: 125,
        commentsCount: 24,
        isFeatured: true
      },
      {
        id: 'news-2',
        title: 'New Hybrid Work Policy Effective May 1, 2025',
        category: 'Policy',
        articleUrl: '#',
        imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop&q=80',
        publishDate: 'Apr 24, 2025',
        likesCount: 88,
        commentsCount: 15
      },
      {
        id: 'news-3',
        title: 'Earth Day 2025: Together for a Greener Tomorrow',
        category: 'Sustainability',
        articleUrl: '#',
        imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&auto=format&fit=crop&q=80',
        publishDate: 'Apr 22, 2025',
        likesCount: 64,
        commentsCount: 9
      }
    ];
  }

  public static getQuickLinks(): IQuickLinkItem[] {
    return [
      { id: 1, title: 'HR Portal', url: '#', iconName: 'People', color: '#0078d4' },
      { id: 2, title: 'IT Support', url: '#', iconName: 'Headset', color: '#0078d4' },
      { id: 3, title: 'Expense Claims', url: '#', iconName: 'PaymentCard', color: '#0078d4' },
      { id: 4, title: 'Travel Booking', url: '#', iconName: 'Airplane', color: '#0078d4' },
      { id: 5, title: 'Learning Hub', url: '#', iconName: 'Education', color: '#0078d4' },
      { id: 6, title: 'Forms', url: '#', iconName: 'OfficeFormsLogo', color: '#0078d4' },
      { id: 7, title: 'Benefits', url: '#', iconName: 'Shield', color: '#0078d4' },
      { id: 8, title: 'Policies', url: '#', iconName: 'Documentation', color: '#0078d4' }
    ];
  }

  public static getM365Apps(): IM365AppItem[] {
    return [
      { id: 'teams', name: 'Teams', iconName: 'TeamsLogo', color: '#6264A7', url: 'https://teams.microsoft.com' },
      { id: 'outlook', name: 'Outlook', iconName: 'OutlookLogo', color: '#0078D4', url: 'https://outlook.office.com' },
      { id: 'planner', name: 'Planner', iconName: 'PlannerLogo', color: '#31752F', url: 'https://tasks.office.com' },
      { id: 'onedrive', name: 'OneDrive', iconName: 'OneDrive', color: '#0078D4', url: 'https://onedrive.live.com' },
      { id: 'sharepoint', name: 'SharePoint', iconName: 'SharePointLogo', color: '#038387', url: 'https://sharepoint.com' },
      { id: 'forms', name: 'Forms', iconName: 'OfficeFormsLogo', color: '#008272', url: 'https://forms.office.com' }
    ];
  }

  public static getEvents(): ICalendarEventItem[] {
    return [
      {
        id: 1,
        title: 'Town Hall Meeting',
        eventDate: '2025-04-28T10:00:00',
        timeRange: '10:00 AM - 11:00 AM',
        location: 'Auditorium',
        month: 'APR',
        dayNumber: '28',
        dayOfWeek: 'Mon',
        imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=200&auto=format&fit=crop&q=80',
        eventUrl: '#'
      },
      {
        id: 2,
        title: 'Project Kickoff',
        eventDate: '2025-04-30T14:00:00',
        timeRange: '2:00 PM - 3:00 PM',
        location: 'Conference Room B',
        month: 'APR',
        dayNumber: '30',
        dayOfWeek: 'Wed',
        imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=200&auto=format&fit=crop&q=80',
        eventUrl: '#'
      },
      {
        id: 3,
        title: 'Wellness Webinar',
        eventDate: '2025-05-02T11:00:00',
        timeRange: '11:00 AM - 12:00 PM',
        location: 'Online',
        month: 'MAY',
        dayNumber: '02',
        dayOfWeek: 'Fri',
        imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=200&auto=format&fit=crop&q=80',
        eventUrl: '#'
      }
    ];
  }

  public static getDocumentLibraries(): IDocumentLibraryItem[] {
    return [
      { id: 'lib-1', title: 'Shared Documents', url: '#', modifiedTime: 'Modified 1h ago', iconName: 'Folder' },
      { id: 'lib-2', title: 'Project Resources', url: '#', modifiedTime: 'Modified 2h ago', iconName: 'Folder' },
      { id: 'lib-3', title: 'Policies & Procedures', url: '#', modifiedTime: 'Modified 1d ago', iconName: 'Folder' }
    ];
  }

  public static getOrgChart(): IOrgChartNode {
    return {
      id: 'exec-1',
      name: 'Priya Sharma',
      role: 'CEO',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      reports: [
        {
          id: 'exec-2',
          name: 'David Kim',
          role: 'CTO',
          photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
        },
        {
          id: 'exec-3',
          name: 'Maria Lopez',
          role: 'COO',
          photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
        },
        {
          id: 'exec-4',
          name: 'James Wilson',
          role: 'CFO',
          photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
        }
      ]
    };
  }

  public static getCountdownEvent(): ICountdownEvent {
    // 23 days, 13 hours, 35 minutes into the future
    const target = new Date(Date.now() + (23 * 86400000) + (13 * 3600000) + (35 * 60000) + (17 * 1000));
    return {
      title: 'Annual Company Summit',
      targetDate: target.toISOString(),
      actionText: 'Save the Date',
      actionUrl: '#'
    };
  }

  public static getFAQs(): IFAQItem[] {
    return [
      { id: 1, question: 'How do I reset my password?', answer: 'Navigate to https://passwordreset.microsoftonline.com or contact IT Support at helpdesk@company.com.', category: 'IT Support' },
      { id: 2, question: 'Where can I find company policies?', answer: 'Company policies are located under the Documents section in the "Policies & Procedures" library.', category: 'Policies' },
      { id: 3, question: 'How to request time off?', answer: 'Submit your PTO request via the HR Portal > Leave Request workflow before the start of each pay period.', category: 'HR' },
      { id: 4, question: 'Who do I contact for IT support?', answer: 'You can submit a ticket in the Helpdesk Portal or call extension 4357 (HELP) for urgent issues.', category: 'IT Support' }
    ];
  }

  public static getTasks(): ITaskItem[] {
    return [
      { id: 1, title: 'Complete Q2 Report', dueDate: '2025-04-28', dueLabel: 'Due Today', isDueToday: true, isCompleted: false },
      { id: 2, title: 'Review Budget Proposal', dueDate: '2025-04-29', dueLabel: 'Due Tomorrow', isDueToday: false, isCompleted: false },
      { id: 3, title: 'Update Project Plan', dueDate: '2025-05-02', dueLabel: 'Due May 2', isDueToday: false, isCompleted: false }
    ];
  }

  public static getAnnouncements(): IAnnouncementItem[] {
    return [
      {
        id: 1,
        title: 'System Maintenance - This weekend (Apr 26-27)',
        department: 'IT Department',
        timeAgo: '2 days ago',
        iconType: 'Megaphone',
        details: 'Core network maintenance will occur Saturday 10 PM to Sunday 4 AM UTC.'
      },
      {
        id: 2,
        title: 'New Benefits Program',
        department: 'HR Department',
        timeAgo: '3 days ago',
        iconType: 'Gift',
        details: 'Enrollment for the expanded dental and wellness wellness stipend is now open.'
      }
    ];
  }

  public static getPoll(): IPollItem {
    return {
      id: 'poll-1',
      question: "What's your preferred work model?",
      options: [
        { id: 'opt-1', text: 'On-site', votes: 142 },
        { id: 'opt-2', text: 'Hybrid', votes: 489 },
        { id: 'opt-3', text: 'Remote', votes: 275 }
      ],
      totalVotes: 906,
      isActive: true
    };
  }

  public static getKPIs(): IImpactKPIItem[] {
    return [
      { id: 1, value: '2,500+', label: 'Employees', iconName: 'People' },
      { id: 2, value: '25', label: 'Global Offices', iconName: 'Globe' },
      { id: 3, value: '#1', label: 'Best Workspace', iconName: 'Trophy' }
    ];
  }
}

