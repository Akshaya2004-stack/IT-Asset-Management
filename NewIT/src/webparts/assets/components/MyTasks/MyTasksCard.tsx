import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './MyTasksCard.module.scss';
import { ITaskItem } from '../../models/IIntranetModels';

export interface IMyTasksCardProps {
  tasks?: ITaskItem[];
  onTaskToggle?: (taskId: string | number, isCompleted: boolean) => void;
  onSeeAll?: () => void;
  canEdit?: boolean;
}

export const MyTasksCard: React.FC<IMyTasksCardProps> = ({
  tasks,
  onTaskToggle,
  onSeeAll,
  canEdit = true
}) => {
  const defaultTasks: ITaskItem[] = [
    {
      id: 1,
      title: 'Complete Q2 Report',
      dueDate: '2025-04-28',
      dueLabel: 'Due Today',
      isDueToday: true,
      isCompleted: false
    },
    {
      id: 2,
      title: 'Review Budget Proposal',
      dueDate: '2025-04-29',
      dueLabel: 'Due Tomorrow',
      isDueToday: false,
      isCompleted: false
    },
    {
      id: 3,
      title: 'Update Project Plan',
      dueDate: '2025-05-02',
      dueLabel: 'Due May 2',
      isDueToday: false,
      isCompleted: false
    }
  ];

  const [taskList, setTaskList] = React.useState<ITaskItem[]>(tasks && tasks.length > 0 ? tasks : defaultTasks);

  React.useEffect(() => {
    if (tasks && tasks.length > 0) {
      setTaskList(tasks);
    }
  }, [tasks]);

  const handleToggle = (task: ITaskItem): void => {
    if (!canEdit) {
      alert("Read-Only Permission: You need Contributor or Edit permissions on SharePoint list 'Intranet_Tasks' to mark tasks complete.");
      return;
    }
    const updated = !task.isCompleted;
    setTaskList((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, isCompleted: updated } : t))
    );
    if (onTaskToggle) {
      onTaskToggle(task.id, updated);
    }
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <Icon iconName="CheckList" className={styles.headerIcon} />
          <h2 className={styles.cardTitle}>My Tasks</h2>
        </div>
        <button className={styles.seeAllBtn} onClick={onSeeAll} type="button">
          <span>See all</span>
          <Icon iconName="ChevronRight" />
        </button>
      </div>

      <div className={styles.tasksList}>
        {taskList.map((task) => (
          <div
            key={task.id}
            className={`${styles.taskItem} ${task.isCompleted ? styles.completed : ''}`}
            onClick={() => handleToggle(task)}
            title={canEdit ? "Click to toggle completion" : "Read-Only: Contributor permissions required"}
          >
            <div className={styles.checkboxCircle}>
              {task.isCompleted ? (
                <Icon iconName="CompletedSolid" className={styles.checkIconFilled} />
              ) : (
                <div className={styles.emptyCircle} />
              )}
            </div>

            <span className={styles.taskTitle}>{task.title}</span>

            <span
              className={`${styles.dueBadge} ${task.isDueToday ? styles.dueToday : ''}`}
            >
              {task.dueLabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

