import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IAssetsProps {
  context: WebPartContext;
  siteTitle?: string;
  bannerImage?: string;
  customGreeting?: string;
  customSubtitle?: string;
  weatherLocation?: string;
  strictSharePointOnly?: boolean;
  showPreviewWhenEmpty?: boolean;
  countdownTitle?: string;
  countdownDate?: string;
  helpdeskUrl?: string;
  newsSourceSiteUrl?: string;
  newsSourceType?: 'auto' | 'sitePages' | 'customList';
  showLeftSidebar?: boolean;
  showGlobalHeader?: boolean;
  showAdminDiagnostics?: boolean;
}
