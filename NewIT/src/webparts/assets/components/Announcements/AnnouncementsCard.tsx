import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './AnnouncementsCard.module.scss';
import { IAnnouncementItem } from '../../models/IIntranetModels';

export interface IAnnouncementsCardProps {
  announcements?: IAnnouncementItem[];
  onSeeAll?: () => void;
}

export const AnnouncementsCard: React.FC<IAnnouncementsCardProps> = ({
  announcements,
  onSeeAll
}) => {
  const defaultAnnouncements: IAnnouncementItem[] = [
    {
      id: 1,
      title: 'System Maintenance',
      department: 'IT Department',
      timeAgo: '2 days ago',
      details: 'This weekend (Apr 26-27)',
      iconType: 'Megaphone'
    },
    {
      id: 2,
      title: 'New Benefits Program',
      department: 'HR Department',
      timeAgo: '3 days ago',
      details: '',
      iconType: 'Gift'
    }
  ];

  const items = announcements && announcements.length > 0 ? announcements : defaultAnnouncements;

  const getIconProps = (type: string) => {
    switch (type) {
      case 'Gift':
        return { icon: 'Giftbox', bgClass: styles.giftBg, colorClass: styles.giftColor };
      case 'Alert':
        return { icon: 'Warning', bgClass: styles.alertBg, colorClass: styles.alertColor };
      case 'Megaphone':
      default:
        return { icon: 'Megaphone', bgClass: styles.megaphoneBg, colorClass: styles.megaphoneColor };
    }
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Ringer" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Announcements</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.announcementsList}>
        {items.map((item) => {
          const iconConfig = getIconProps(item.iconType);
          return (
            <div key={item.id} className={styles.announcementItem}>
              <div className={`${styles.iconContainer} ${iconConfig.bgClass}`}>
                <Icon iconName={iconConfig.icon} className={iconConfig.colorClass} />
              </div>

              <div className={styles.textGroup}>
                <h4 className={styles.announcementTitle}>
                  {item.title}{' '}
                  {item.details && <span className={styles.detailsHighlight}>{item.details}</span>}
                </h4>
                <div className={styles.metaRow}>
                  <span className={styles.department}>{item.department}</span>
                  <span className={styles.dotSeparator}>•</span>
                  <span className={styles.timeAgo}>{item.timeAgo}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

