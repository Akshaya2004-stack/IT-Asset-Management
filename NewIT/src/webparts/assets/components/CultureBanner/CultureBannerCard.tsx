import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './CultureBannerCard.module.scss';

export interface ICultureBannerCardProps {
  headline?: string;
  actionText?: string;
  actionUrl?: string;
  imageUrl?: string;
}

export const CultureBannerCard: React.FC<ICultureBannerCardProps> = ({
  headline = 'Building a brighter future together.',
  actionText = 'Learn More',
  actionUrl = '#',
  imageUrl = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=80'
}) => {
  return (
    <div
      className={styles.cardContainer}
      style={{ backgroundImage: `url('${imageUrl}')` }}
    >
      <div className={styles.overlay} />

      <div className={styles.content}>
        <h3 className={styles.headline}>{headline}</h3>
        <a href={actionUrl} className={styles.learnMoreBtn}>
          <span>{actionText}</span>
          <Icon iconName="ChevronRight" className={styles.chevronIcon} />
        </a>
      </div>
    </div>
  );
};

