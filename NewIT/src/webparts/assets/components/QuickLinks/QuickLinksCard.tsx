import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './QuickLinksCard.module.scss';
import { IQuickLinkItem } from '../../models/IIntranetModels';

export interface IQuickLinksCardProps {
  links: IQuickLinkItem[];
  onSeeAll?: () => void;
}

export const QuickLinksCard: React.FC<IQuickLinksCardProps> = ({ links, onSeeAll }) => {
  if (!links || links.length === 0) {
    return (
      <div className={styles.cardContainer}>
        <div className={styles.cardHeader}>
          <div className={styles.titleGroup}>
            <Icon iconName="Link" className={styles.headerIcon} />
            <h2 className={styles.cardTitle}>Quick Links</h2>
          </div>
        </div>
        <div className={styles.emptyState}>
          <Icon iconName="Link" className={styles.emptyIcon} />
          <p>No links configured in 'Intranet_QuickLinks'.</p>
        </div>
      </div>
    );
  }

  const getSafeIcon = (iconName?: string): string => {
    const lower = (iconName || '').toLowerCase();
    if (lower.indexOf('form') !== -1 || lower.indexOf('survey') !== -1) {
      return 'Survey';
    }
    if (lower.indexOf('polic') !== -1 || lower.indexOf('rule') !== -1 || lower.indexOf('doc') !== -1 || lower.indexOf('file') !== -1) {
      return 'TextDocument';
    }
    if (lower.indexOf('hr') !== -1 || lower.indexOf('people') !== -1 || lower.indexOf('employee') !== -1) {
      return 'People';
    }
    if (lower.indexOf('it') !== -1 || lower.indexOf('support') !== -1 || lower.indexOf('headset') !== -1) {
      return 'Headset';
    }
    if (lower.indexOf('expense') !== -1 || lower.indexOf('claim') !== -1 || lower.indexOf('payment') !== -1 || lower.indexOf('finance') !== -1) {
      return 'PaymentCard';
    }
    if (lower.indexOf('travel') !== -1 || lower.indexOf('flight') !== -1 || lower.indexOf('airplane') !== -1) {
      return 'Airplane';
    }
    if (lower.indexOf('learn') !== -1 || lower.indexOf('education') !== -1 || lower.indexOf('hub') !== -1 || lower.indexOf('training') !== -1) {
      return 'Education';
    }
    if (lower.indexOf('benefit') !== -1 || lower.indexOf('shield') !== -1 || lower.indexOf('health') !== -1 || lower.indexOf('insurance') !== -1) {
      return 'Shield';
    }
    return iconName || 'Link';
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Link" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Quick Links</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.linksGrid}>
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target={link.target || '_blank'}
            rel="noopener noreferrer"
            className={styles.linkTile}
          >
            <div className={styles.iconContainer}>
              <Icon iconName={getSafeIcon(link.iconName)} className={styles.linkIcon} />
            </div>
            <span className={styles.linkTitle}>{link.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

