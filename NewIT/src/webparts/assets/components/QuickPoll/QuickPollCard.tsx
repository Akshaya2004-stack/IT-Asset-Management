import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './QuickPollCard.module.scss';
import { IPollItem } from '../../models/IIntranetModels';

export interface IQuickPollCardProps {
  poll?: IPollItem;
  onVote?: (optionId: string) => void;
  onSeeAll?: () => void;
}

export const QuickPollCard: React.FC<IQuickPollCardProps> = ({ poll, onVote, onSeeAll }) => {
  const defaultPoll: IPollItem = {
    id: 1,
    question: "What's your preferred work model?",
    options: [
      { id: 'opt-1', text: 'On-site', votes: 142 },
      { id: 'opt-2', text: 'Hybrid', votes: 489 },
      { id: 'opt-3', text: 'Remote', votes: 275 }
    ],
    totalVotes: 906,
    isActive: true
  };

  const currentPoll = poll || defaultPoll;
  const [selectedOption, setSelectedOption] = React.useState<string>('opt-2');
  const [hasVoted, setHasVoted] = React.useState<boolean>(false);
  const [voteStats, setVoteStats] = React.useState(currentPoll.options);

  const handleVoteSubmit = () => {
    if (!selectedOption) return;
    setHasVoted(true);
    setVoteStats((prev) =>
      prev.map((opt) => (opt.id === selectedOption ? { ...opt, votes: opt.votes + 1 } : opt))
    );
    if (onVote) {
      onVote(selectedOption);
    }
  };

  const total = voteStats.reduce((sum, curr) => sum + curr.votes, 0);

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="Survey" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>Quick Poll</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.pollBody}>
        <div className={styles.pollLeft}>
          <h3 className={styles.questionText}>{currentPoll.question}</h3>

          {!hasVoted ? (
            <div className={styles.optionsList}>
              {currentPoll.options.map((opt) => (
                <label key={opt.id} className={styles.radioOption}>
                  <input
                    type="radio"
                    name="workModelPoll"
                    value={opt.id}
                    checked={selectedOption === opt.id}
                    onChange={() => setSelectedOption(opt.id)}
                    className={styles.radioInput}
                  />
                  <span className={styles.optionLabel}>{opt.text}</span>
                </label>
              ))}

              <div className={styles.voteBtnRow}>
                <button
                  type="button"
                  className={styles.voteButton}
                  onClick={handleVoteSubmit}
                  disabled={!selectedOption}
                >
                  Vote
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.resultsList}>
              {voteStats.map((opt) => {
                const pct = total > 0 ? Math.round((opt.votes / total) * 100) : 0;
                return (
                  <div key={opt.id} className={styles.resultItem}>
                    <div className={styles.resultLabelRow}>
                      <span className={styles.resultText}>{opt.text}</span>
                      <span className={styles.resultPct}>{pct}%</span>
                    </div>
                    <div className={styles.barContainer}>
                      <div className={styles.barFill} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
              <span className={styles.totalVotesText}>{total} total votes</span>
            </div>
          )}
        </div>

        <div className={styles.pollGraphic}>
          <img
            src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=220&auto=format&fit=crop&q=80"
            alt="Workplace Illustration"
            className={styles.graphicImg}
          />
        </div>
      </div>
    </div>
  );
};

