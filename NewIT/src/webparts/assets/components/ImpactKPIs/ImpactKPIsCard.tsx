import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './ImpactKPIsCard.module.scss';
import { IImpactKPIItem } from '../../models/IIntranetModels';

export interface IImpactKPIsCardProps {
  kpis?: IImpactKPIItem[];
}

export const ImpactKPIsCard: React.FC<IImpactKPIsCardProps> = ({ kpis }) => {
  const defaultKpis: IImpactKPIItem[] = [
    { id: 1, value: '2,500+', label: 'Employees', iconName: 'People' },
    { id: 2, value: '25', label: 'Global Offices', iconName: 'Globe' },
    { id: 3, value: '#1', label: 'Best Workspace', iconName: 'Trophy' }
  ];

  const items = kpis && kpis.length > 0 ? kpis : defaultKpis;

  return (
    <div className={styles.cardContainer}>
      <div className={styles.mapWatermark} />

      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="BarChartVertical" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Our Impact</h2>
        </div>
      </div>

      <div className={styles.kpiGrid}>
        {items.map((kpi) => (
          <div key={kpi.id} className={styles.kpiItem}>
            <div className={styles.iconWrapper}>
              <Icon iconName={kpi.iconName || 'Group'} className={styles.kpiIcon} />
            </div>
            <div className={styles.metricVal}>{kpi.value}</div>
            <div className={styles.metricLabel}>{kpi.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

