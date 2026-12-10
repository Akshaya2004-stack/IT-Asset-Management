import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './GlobalHeader.module.scss';
import { ICurrentUserProfile } from '../../models/IIntranetModels';

export interface IGlobalHeaderProps {
  currentUser: ICurrentUserProfile;
  siteTitle?: string;
  activeRoute?: string;
  onRouteChange?: (route: string) => void;
  onSearch?: (query: string) => void;
}

interface INavTab {
  name: string;
  route: string;
}

export const GlobalHeader: React.FC<IGlobalHeaderProps> = ({
  currentUser,
  siteTitle = 'Contoso',
  activeRoute = 'home',
  onRouteChange,
  onSearch
}) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const navItems: INavTab[] = [
    { name: 'Home', route: 'home' },
    { name: 'Our Organization', route: 'orgchart' },
    { name: 'Resources', route: 'resources' },
    { name: 'Tools', route: 'tools' },
    { name: 'Departments', route: 'departments' },
    { name: 'About Us', route: 'about' }
  ];

  const handleTabClick = (e: React.MouseEvent, route: string): void => {
    e.preventDefault();
    window.location.hash = `#/${route}`;
    if (onRouteChange) {
      onRouteChange(route);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && onSearch) {
      onSearch(searchQuery);
    }
  };

  const normalizedActive = (activeRoute || 'home').toLowerCase().replace(/^#\/?/, '');

  return (
    <header className={styles.globalHeader}>
      <div className={styles.topRow}>
        <a
          href="#/home"
          className={styles.brandSection}
          onClick={(e) => handleTabClick(e, 'home')}
          title="Return to Intranet Homepage"
        >
          <div className={styles.logoCircle}>
            <span className={styles.logoC}>C</span>
          </div>
          <span className={styles.brandTitle}>{siteTitle}</span>
        </a>

        <nav className={styles.mainNav}>
          {navItems.map((item) => {
            const isActive = normalizedActive === item.route;
            return (
              <a
                key={item.route}
                href={`#/${item.route}`}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                onClick={(e) => handleTabClick(e, item.route)}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className={styles.rightActions}>
          <div className={styles.searchBar}>
            <Icon iconName="Search" className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search across SharePoint..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className={styles.searchInput}
            />
          </div>

          <a href="#/following" className={styles.iconBtn} title="Following" onClick={(e) => handleTabClick(e, 'following')}>
            <Icon iconName="FavoriteStar" />
            <span>Following</span>
          </a>
          <button className={styles.iconBtn} title="Share page" type="button" onClick={() => {
            if (navigator.clipboard) {
              void navigator.clipboard.writeText(window.location.href);
              alert('Page URL copied to clipboard!');
            }
          }}>
            <Icon iconName="Share" />
            <span>Share</span>
          </button>
          <a href="#/notifications" className={styles.iconBtnOnly} title="Notifications" onClick={(e) => handleTabClick(e, 'notifications')}>
            <Icon iconName="Ringer" />
          </a>
          <a href="#/settings" className={styles.iconBtnOnly} title="Settings" onClick={(e) => handleTabClick(e, 'settings')}>
            <Icon iconName="Settings" />
          </a>

          <div
            className={styles.userProfile}
            title={`${currentUser.displayName} (${currentUser.email})`}
            onClick={(e) => handleTabClick(e, 'profile')}
          >
            {currentUser.photoUrl ? (
              <img
                src={currentUser.photoUrl}
                alt={currentUser.displayName}
                className={styles.userAvatar}
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : (
              <div className={styles.avatarFallback}>
                {currentUser.displayName ? currentUser.displayName.charAt(0) : 'U'}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
