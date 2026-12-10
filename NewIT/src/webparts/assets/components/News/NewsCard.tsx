import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './NewsCard.module.scss';
import { INewsItem } from '../../models/IIntranetModels';

export interface INewsCardProps {
  news: INewsItem[];
  onSeeAll?: () => void;
  siteUrl?: string;
}

export const NewsCard: React.FC<INewsCardProps> = ({ news, onSeeAll }) => {
  if (!news || news.length === 0) {
    return (
      <div className={styles.cardContainer}>
        <div className={styles.cardHeader}>
          <div className={styles.titleGroup}>
            <Icon iconName="News" className={styles.headerIcon} />
            <h2 className={styles.cardTitle}>News</h2>
          </div>
        </div>
        <div className={styles.emptyState}>
          <Icon iconName="News" className={styles.emptyIcon} />
          <p>No company news articles found in SharePoint list 'Intranet_News'.</p>
        </div>
      </div>
    );
  }

  const featured = news[0];
  const secondary = news.slice(1, 3);

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Megaphone" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>News</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.cardBody}>
        {/* Featured Story */}
        <a href={featured.articleUrl} className={styles.featuredStory}>
          <div className={styles.imageWrapper}>
            <img src={featured.imageUrl} alt={featured.title} className={styles.featuredImage} />
          </div>
          <div className={styles.featuredContent}>
            <span className={styles.categoryBadge}>{featured.category || 'Company News'}</span>
            <h3 className={styles.featuredTitle}>{featured.title}</h3>
            <div className={styles.metaRow}>
              <span className={styles.publishDate}>{featured.publishDate}</span>
              <div className={styles.engagement}>
                <span className={styles.statItem} title="Likes">
                  <Icon iconName="Heart" className={styles.statIcon} />
                  <span>{featured.likesCount}</span>
                </span>
                <span className={styles.statItem} title="Comments">
                  <Icon iconName="Comment" className={styles.statIcon} />
                  <span>{featured.commentsCount}</span>
                </span>
              </div>
            </div>
          </div>
        </a>

        {/* Secondary Stories */}
        <div className={styles.secondaryList}>
          {secondary.map((item) => (
            <a key={item.id} href={item.articleUrl} className={styles.secondaryItem}>
              <img src={item.imageUrl} alt={item.title} className={styles.secondaryThumb} />
              <div className={styles.secondaryText}>
                <h4 className={styles.secondaryTitle}>{item.title}</h4>
                <span className={styles.secondaryDate}>{item.publishDate}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

