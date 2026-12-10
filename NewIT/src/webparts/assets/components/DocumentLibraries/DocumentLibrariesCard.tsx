import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './DocumentLibrariesCard.module.scss';
import { IDocumentLibraryItem } from '../../models/IIntranetModels';

export interface IDocumentLibrariesCardProps {
  libraries: IDocumentLibraryItem[];
  onSeeAll?: () => void;
  onViewAll?: () => void;
}

export const DocumentLibrariesCard: React.FC<IDocumentLibrariesCardProps> = ({
  libraries,
  onSeeAll,
  onViewAll
}) => {
  if (!libraries || libraries.length === 0) {
    return (
      <div className={styles.cardContainer}>
        <div className={styles.cardHeader}>
          <div className={styles.titleGroup}>
            <Icon iconName="Folder" className={styles.headerIcon} />
            <h2 className={styles.cardTitle}>Document Libraries</h2>
          </div>
        </div>
        <div className={styles.emptyState}>
          <Icon iconName="Folder" className={styles.emptyIcon} />
          <p>No document libraries found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Folder" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Document Libraries</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.librariesList}>
        {libraries.map((lib) => (
          <div key={lib.id} className={styles.libraryItem}>
            <div className={styles.folderIconWrapper}>
              <Icon iconName="FabricFolder" className={styles.folderIcon} />
            </div>

            <a href={lib.url} className={styles.libTextGroup}>
              <h4 className={styles.libTitle}>{lib.title}</h4>
              <span className={styles.libModified}>{lib.modifiedTime}</span>
            </a>

            <button className={styles.ellipsisBtn} title="More options" type="button">
              <Icon iconName="More" />
            </button>
          </div>
        ))}
      </div>

      <div className={styles.bottomRow}>
        <button className={styles.viewAllBtn} onClick={onViewAll || onSeeAll} type="button">
          <span>View all libraries</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>
    </div>
  );
};

