import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './HeroBanner.module.scss';
import { ICurrentUserProfile } from '../../models/IIntranetModels';

export interface IHeroBannerProps {
  currentUser: ICurrentUserProfile;
  bannerImage?: string;
  customGreeting?: string;
  customSubtitle?: string;
  ctaText?: string;
  ctaUrl?: string;
  weatherLocation?: string;
}

export const HeroBanner: React.FC<IHeroBannerProps> = ({
  currentUser,
  bannerImage,
  customGreeting,
  customSubtitle = 'Together we innovate, grow and succeed.',
  ctaText = 'Explore Our Journey',
  ctaUrl = '#',
  weatherLocation = 'New York, USA'
}) => {
  const [currentSlide, setCurrentSlide] = React.useState<number>(0);
  const [currentTime, setCurrentTime] = React.useState<Date>(new Date());

  // Live ticking clock
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const slides = [
    {
      subtitle: customSubtitle,
      image: bannerImage || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80'
    },
    {
      subtitle: 'Driving innovation and collaborative excellence worldwide.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=80'
    },
    {
      subtitle: 'Empowering teams with modern cloud technologies.',
      image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&auto=format&fit=crop&q=80'
    }
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Format Clock & Date
  const timeString = currentTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const dateString = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const firstName = currentUser.displayName ? currentUser.displayName.split(' ')[0] : 'Sarah';

  return (
    <div
      className={styles.heroBanner}
      style={{ backgroundImage: `url('${slides[currentSlide].image}')` }}
    >
      <div className={styles.overlay} />

      <div className={styles.contentContainer}>
        <div className={styles.leftContent}>
          <h1 className={styles.welcomeTitle}>
            {customGreeting || `Welcome back, ${firstName}!`}
          </h1>
          <p className={styles.subtitle}>{slides[currentSlide].subtitle}</p>

          <a href={ctaUrl} className={styles.ctaButton}>
            <span>{ctaText}</span>
            <Icon iconName="ChevronRight" className={styles.ctaIcon} />
          </a>

          {/* Carousel navigation dots & controls */}
          <div className={styles.carouselNav}>
            <button
              className={styles.carouselArrow}
              onClick={handlePrev}
              title="Previous"
              type="button"
            >
              <Icon iconName="ChevronLeft" />
            </button>
            <div className={styles.dotsGroup}>
              {slides.map((_, idx) => (
                <span
                  key={idx}
                  className={`${styles.dot} ${idx === currentSlide ? styles.activeDot : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                />
              ))}
            </div>
            <button
              className={styles.carouselArrow}
              onClick={handleNext}
              title="Next"
              type="button"
            >
              <Icon iconName="ChevronRight" />
            </button>
          </div>
        </div>

        {/* Right floating Glassmorphic Clock & Weather Widget */}
        <div className={styles.weatherClockCard}>
          <div className={styles.clockHeader}>
            <span className={styles.dateLabel}>{dateString}</span>
            <div className={styles.digitalClock}>{timeString}</div>
          </div>

          <div className={styles.weatherRow}>
            <div className={styles.weatherIconBox}>
              <Icon iconName="Sunny" className={styles.sunIcon} />
            </div>
            <div className={styles.weatherDetails}>
              <div className={styles.tempCondition}>
                <span className={styles.temperature}>28°C</span>
                <span className={styles.condition}>Sunny</span>
              </div>
              <div className={styles.location}>{weatherLocation}</div>
              <a href="#" className={styles.forecastLink}>
                View forecast
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

