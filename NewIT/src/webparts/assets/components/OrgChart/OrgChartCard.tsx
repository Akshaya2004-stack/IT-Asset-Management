import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './OrgChartCard.module.scss';
import { IOrgChartNode } from '../../models/IIntranetModels';

export interface IOrgChartCardProps {
  rootNode?: IOrgChartNode;
  onViewOrgChart?: () => void;
}

export const OrgChartCard: React.FC<IOrgChartCardProps> = ({ rootNode, onViewOrgChart }) => {
  const defaultOrg: IOrgChartNode = {
    id: 'exec-1',
    name: 'Priya Sharma',
    role: 'CEO',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    reports: [
      {
        id: 'exec-2',
        name: 'David Kim',
        role: 'CTO',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
      },
      {
        id: 'exec-3',
        name: 'Maria Lopez',
        role: 'COO',
        photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
      },
      {
        id: 'exec-4',
        name: 'James Wilson',
        role: 'CFO',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
      }
    ]
  };

  const org = rootNode || defaultOrg;

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Org" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Organization Chart</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onViewOrgChart} type="button">
          <span>View org chart</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.treeContainer}>
        {/* CEO Root Node */}
        <div className={styles.rootLevel}>
          <div className={styles.personNode}>
            <img
              src={org.photoUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'}
              alt={org.name}
              className={styles.avatar}
            />
            <div className={styles.personInfo}>
              <span className={styles.personName}>{org.name}</span>
              <span className={styles.personRole}>{org.role}</span>
            </div>
          </div>
        </div>

        {/* Tree Connectors */}
        <div className={styles.treeLines}>
          <div className={styles.verticalStem} />
          <div className={styles.horizontalBar} />
        </div>

        {/* Subordinates Level */}
        <div className={styles.subordinatesLevel}>
          {(org.reports || []).map((sub) => (
            <div key={sub.id} className={styles.subCol}>
              <div className={styles.subStem} />
              <div className={styles.subPersonNode}>
                <img
                  src={sub.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'}
                  alt={sub.name}
                  className={styles.subAvatar}
                />
                <span className={styles.subName}>{sub.name}</span>
                <span className={styles.subRole}>{sub.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

