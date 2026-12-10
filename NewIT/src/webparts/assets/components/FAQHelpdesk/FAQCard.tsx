import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './FAQCard.module.scss';
import { IFAQItem } from '../../models/IIntranetModels';

export interface IFAQCardProps {
  faqs?: IFAQItem[];
  helpdeskUrl?: string;
  onSeeAll?: () => void;
}

export const FAQCard: React.FC<IFAQCardProps> = ({
  faqs,
  helpdeskUrl = '#',
  onSeeAll
}) => {
  const defaultFaqs: IFAQItem[] = [
    {
      id: 1,
      question: 'How do I reset my password?',
      answer: 'Navigate to https://passwordreset.microsoftonline.com or reach out to IT Support.'
    },
    {
      id: 2,
      question: 'Where can I find company policies?',
      answer: 'Policies and standard procedures are in the Document Libraries section under Policies & Procedures.'
    },
    {
      id: 3,
      question: 'How to request time off?',
      answer: 'Submit your PTO request via the HR Portal under Leave Requests.'
    },
    {
      id: 4,
      question: 'Who do I contact for IT support?',
      answer: 'Open a ticket via the IT Support link or call extension 4357.'
    }
  ];

  const faqList = faqs && faqs.length > 0 ? faqs : defaultFaqs;
  const [expandedId, setExpandedId] = React.useState<string | number | null>(null);

  const toggleExpand = (id: string | number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Help" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>FAQs / Helpdesk</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.faqList}>
        {faqList.slice(0, 4).map((faq) => {
          const isExpanded = expandedId === faq.id;
          return (
            <div key={faq.id} className={styles.faqItem}>
              <button
                className={styles.questionBtn}
                onClick={() => toggleExpand(faq.id)}
                type="button"
              >
                <span className={styles.questionText}>{faq.question}</span>
                <Icon
                  iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                  className={styles.chevronIcon}
                />
              </button>
              {isExpanded && (
                <div className={styles.answerBox}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.helpdeskBanner}>
        <div className={styles.helpIconCircle}>
          <Icon iconName="Headset" className={styles.headsetIcon} />
        </div>
        <div className={styles.helpTextGroup}>
          <span className={styles.needHelp}>Need more help?</span>
          <a href={helpdeskUrl} className={styles.helpdeskLink}>
            Visit our Helpdesk <Icon iconName="ChevronRight" className={styles.miniChevron} />
          </a>
        </div>
      </div>
    </div>
  );
};

