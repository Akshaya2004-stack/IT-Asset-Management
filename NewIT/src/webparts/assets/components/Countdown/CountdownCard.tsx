import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './CountdownCard.module.scss';
import { ICountdownEvent } from '../../models/IIntranetModels';

export interface ICountdownCardProps {
  countdownEvent?: ICountdownEvent;
}

interface ITimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownCard: React.FC<ICountdownCardProps> = ({ countdownEvent }) => {
  const targetDateStr = countdownEvent?.targetDate || new Date(Date.now() + 23 * 86400000 + 13 * 3600000 + 35 * 60000 + 17 * 1000).toISOString();
  const eventTitle = countdownEvent?.title || 'Annual Company Summit';
  const actionText = countdownEvent?.actionText || 'Save the Date';
  const actionUrl = countdownEvent?.actionUrl || '#';

  const calculateTimeLeft = (): ITimeLeft => {
    const diff = new Date(targetDateStr).getTime() - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = React.useState<ITimeLeft>(calculateTimeLeft());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDateStr]);

  const padZero = (val: number): string => {
    return val < 10 ? '0' + val : '' + val;
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.overlay} />

      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Clock" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Countdown Timer</h2>
        </div>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.eventHeading}>{eventTitle}</h3>

        <div className={styles.timerGrid}>
          <div className={styles.timeBlock}>
            <span className={styles.timeVal}>{padZero(timeLeft.days)}</span>
            <span className={styles.timeUnit}>Days</span>
          </div>
          <div className={styles.timeBlock}>
            <span className={styles.timeVal}>{padZero(timeLeft.hours)}</span>
            <span className={styles.timeUnit}>Hours</span>
          </div>
          <div className={styles.timeBlock}>
            <span className={styles.timeVal}>{padZero(timeLeft.minutes)}</span>
            <span className={styles.timeUnit}>Minutes</span>
          </div>
          <div className={styles.timeBlock}>
            <span className={styles.timeVal}>{padZero(timeLeft.seconds)}</span>
            <span className={styles.timeUnit}>Seconds</span>
          </div>
        </div>

        <div className={styles.actionRow}>
          <a href={actionUrl} className={styles.saveDateBtn}>
            <span>{actionText}</span>
            <Icon iconName="ChevronRight" className={styles.actionIcon} />
          </a>
        </div>
      </div>
    </div>
  );
};
