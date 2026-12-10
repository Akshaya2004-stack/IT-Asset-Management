import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './M365AppsCard.module.scss';
import { IM365AppItem } from '../../models/IIntranetModels';

export interface IM365AppsCardProps {
  apps?: IM365AppItem[];
  onSeeAll?: () => void;
  onMoreApps?: () => void;
}

export const M365AppsCard: React.FC<IM365AppsCardProps> = ({ apps, onSeeAll, onMoreApps }) => {
  const defaultApps: IM365AppItem[] = [
    { id: 'teams', name: 'Teams', iconName: 'TeamsLogo', color: '#6264A7', url: 'https://teams.microsoft.com' },
    { id: 'outlook', name: 'Outlook', iconName: 'OutlookLogo', color: '#0078D4', url: 'https://outlook.office.com' },
    { id: 'planner', name: 'Planner', iconName: 'PlannerLogo', color: '#31752F', url: 'https://tasks.office.com' },
    { id: 'onedrive', name: 'OneDrive', iconName: 'OneDrive', color: '#0078D4', url: 'https://onedrive.live.com' },
    { id: 'sharepoint', name: 'SharePoint', iconName: 'SharePointLogo', color: '#038387', url: 'https://sharepoint.com' },
    { id: 'forms', name: 'Forms', iconName: 'OfficeFormsLogo', color: '#008272', url: 'https://forms.office.com' }
  ];

  const appList = apps && apps.length > 0 ? apps : defaultApps;

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <div className={styles.m365GridIcon}>
            <span className={styles.dot1} />
            <span className={styles.dot2} />
            <span className={styles.dot3} />
            <span className={styles.dot4} />
          </div>
          <h2 className={styles.cardTitle}>Microsoft 365</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.appsGrid}>
        {appList.map((app) => (
          <a
            key={app.id}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.appTile}
            title={app.name}
          >
            <div className={styles.iconContainer} style={{ color: app.color }}>
              <Icon iconName={app.iconName || 'AppIconDefault'} className={styles.appIcon} />
            </div>
            <span className={styles.appName}>{app.name}</span>
          </a>
        ))}
      </div>

      <div className={styles.bottomRow}>
        <a
          href="https://www.office.com/apps"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.moreAppsBtn}
          onClick={onMoreApps}
        >
          <span>More apps</span>
          <Icon iconName="ChevronRight" className={styles.moreIcon} />
        </a>
      </div>
    </div>
  );
};

