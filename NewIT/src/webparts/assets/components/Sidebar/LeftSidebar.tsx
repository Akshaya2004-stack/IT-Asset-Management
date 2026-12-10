import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './LeftSidebar.module.scss';

export interface ILeftSidebarProps {
  activeRoute?: string;
  onRouteChange?: (route: string) => void;
  siteUrl?: string;
  canEdit?: boolean;
}

interface ISidebarItem {
  id: string;
  name: string;
  iconName: string;
  route: string;
}

export const LeftSidebar: React.FC<ILeftSidebarProps> = ({
  activeRoute = 'home',
  onRouteChange,
  siteUrl = '#',
  canEdit = false
}) => {
  const mainItems: ISidebarItem[] = [
    { id: 'home', name: 'Home', iconName: 'Home', route: 'home' },
    { id: 'news', name: 'News', iconName: 'News', route: 'news' },
    { id: 'pages', name: 'Pages', iconName: 'PageList', route: 'pages' },
    { id: 'docs', name: 'Documents', iconName: 'Document', route: 'documents' },
    { id: 'tasks', name: 'Tasks', iconName: 'TaskLogo', route: 'tasks' },
    { id: 'calendar', name: 'Calendar', iconName: 'Calendar', route: 'calendar' },
    { id: 'approvals', name: 'Approvals', iconName: 'WorkFlow', route: 'approvals' },
    { id: 'recycle', name: 'Recycle bin', iconName: 'RecycleBin', route: 'recycle' }
  ];

  const handleSelect = (e: React.MouseEvent, route: string): void => {
    e.preventDefault();
    window.location.hash = `#/${route}`;
    if (onRouteChange) {
      onRouteChange(route);
    }
  };

  const normalizedActive = (activeRoute || 'home').toLowerCase().replace(/^#\/?/, '');

  return (
    <aside className={styles.leftSidebar}>
      <nav className={styles.navStack}>
        {mainItems.map((item) => {
          const isActive =
            normalizedActive === item.route ||
            (item.route === 'documents' && normalizedActive === 'docs');

          return (
            <a
              key={item.id}
              href={`#/${item.route}`}
              className={`${styles.sideBtn} ${isActive ? styles.active : ''}`}
              onClick={(e) => handleSelect(e, item.route)}
              title={item.name}
            >
              <div className={styles.iconWrapper}>
                <Icon iconName={item.iconName} className={styles.icon} />
              </div>
              <span className={styles.label}>{item.name}</span>
            </a>
          );
        })}
      </nav>

      {canEdit && (
        <div className={styles.bottomSection}>
          <a
            href="#/customize"
            className={styles.sideBtn}
            onClick={(e) => handleSelect(e, 'customize')}
            title="Edit Navigation (Contributors & Owners)"
          >
            <div className={styles.iconWrapper}>
              <Icon iconName="Edit" className={styles.icon} />
            </div>
            <span className={styles.label}>Edit</span>
          </a>
        </div>
      )}
    </aside>
  );
};
