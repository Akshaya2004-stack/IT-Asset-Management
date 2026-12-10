import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './EventsCalendarCard.module.scss';
import { ICalendarEventItem } from '../../models/IIntranetModels';

export interface IEventsCalendarCardProps {
  events: ICalendarEventItem[];
  onSeeAll?: () => void;
  onViewAll?: () => void;
}

export const EventsCalendarCard: React.FC<IEventsCalendarCardProps> = ({
  events,
  onSeeAll,
  onViewAll
}) => {
  if (!events || events.length === 0) {
    return (
      <div className={styles.cardContainer}>
        <div className={styles.cardHeader}>
          <div className={styles.titleGroup}>
            <Icon iconName="Calendar" className={styles.headerIcon} />
            <h2 className={styles.cardTitle}>Events Calendar</h2>
          </div>
        </div>
        <div className={styles.emptyState}>
          <Icon iconName="Calendar" className={styles.emptyIcon} />
          <p>No upcoming events found in 'Intranet_Events'.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Calendar" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Events Calendar</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.eventsList}>
        {events.map((evt) => (
          <a key={evt.id} href={evt.eventUrl || '#'} className={styles.eventItem}>
            <div className={styles.dateChip}>
              <span className={styles.chipMonth}>{evt.month}</span>
              <span className={styles.chipDay}>{evt.dayNumber}</span>
              <span className={styles.chipDayOfWeek}>{evt.dayOfWeek}</span>
            </div>

            <div className={styles.eventDetails}>
              <h4 className={styles.eventTitle}>{evt.title}</h4>
              <div className={styles.metaRow}>
                <span className={styles.timeRange}>{evt.timeRange}</span>
              </div>
              <div className={styles.locationRow}>
                <Icon iconName="POI" className={styles.locationIcon} />
                <span className={styles.locationText}>{evt.location}</span>
              </div>
            </div>

            {evt.imageUrl && (
              <img src={evt.imageUrl} alt={evt.title} className={styles.eventThumb} />
            )}
          </a>
        ))}
      </div>

      <div className={styles.bottomRow}>
        <button className={styles.viewAllBtn} onClick={onViewAll || onSeeAll} type="button">
          <span>View all events</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>
    </div>
  );
};

