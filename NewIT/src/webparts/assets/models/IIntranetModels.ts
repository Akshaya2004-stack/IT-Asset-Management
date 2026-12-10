export interface INewsItem {
  id: string | number;
  title: string;
  category: string;
  summary?: string;
  articleUrl: string;
  imageUrl: string;
  publishDate: string;
  likesCount: number;
  commentsCount: number;
  isFeatured?: boolean;
}

export interface IQuickLinkItem {
  id: string | number;
  title: string;
  url: string;
  iconName: string;
  color?: string;
  target?: string;
  order?: number;
}

export interface IM365AppItem {
  id: string;
  name: string;
  iconUrl?: string;
  iconName: string;
  url: string;
  color: string;
  description?: string;
}

export interface ICalendarEventItem {
  id: string | number;
  title: string;
  eventDate: string;
  endDate?: string;
  timeRange: string;
  location: string;
  category?: string;
  imageUrl?: string;
  eventUrl?: string;
  month: string;
  dayNumber: string;
  dayOfWeek: string;
}

export interface IDocumentLibraryItem {
  id: string;
  title: string;
  url: string;
  itemCount?: number;
  modifiedTime: string;
  iconName?: string;
}

export interface IOrgChartNode {
  id: string;
  name: string;
  role: string;
  department?: string;
  photoUrl?: string;
  email?: string;
  reports?: IOrgChartNode[];
}

export interface ICountdownEvent {
  title: string;
  targetDate: string;
  actionText?: string;
  actionUrl?: string;
  backgroundImageUrl?: string;
}

export interface IFAQItem {
  id: string | number;
  question: string;
  answer: string;
  category?: string;
  order?: number;
}

export interface ITaskItem {
  id: string | number;
  title: string;
  dueDate: string;
  dueLabel: string;
  isDueToday?: boolean;
  isCompleted: boolean;
  priority?: 'High' | 'Normal' | 'Low';
}

export interface IAnnouncementItem {
  id: string | number;
  title: string;
  department: string;
  timeAgo: string;
  iconType: 'Megaphone' | 'Gift' | 'Alert' | 'Info';
  details?: string;
  actionUrl?: string;
}

export interface IPollOption {
  id: string;
  text: string;
  votes: number;
}

export interface IPollItem {
  id: string | number;
  question: string;
  options: IPollOption[];
  totalVotes: number;
  userVotedOptionId?: string;
  isActive: boolean;
}

export interface IImpactKPIItem {
  id: string | number;
  value: string;
  label: string;
  iconName: string;
}

export interface IWeatherInfo {
  temperature: string;
  condition: string;
  location: string;
  icon: string;
}

export interface ICurrentUserProfile {
  displayName: string;
  email: string;
  jobTitle?: string;
  photoUrl?: string;
}

