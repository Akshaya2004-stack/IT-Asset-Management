import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import styles from './DedicatedView.module.scss';
import {
  INewsItem,
  ICalendarEventItem,
  IDocumentLibraryItem,
  IOrgChartNode,
  IFAQItem,
  ITaskItem,
  IAnnouncementItem,
  IPollItem,
  ICurrentUserProfile
} from '../../models/IIntranetModels';
import { IUserPermissions } from '../../services/PermissionService';

export interface IDedicatedViewProps {
  route: string;
  currentUser: ICurrentUserProfile;
  news: INewsItem[];
  events: ICalendarEventItem[];
  documentLibraries: IDocumentLibraryItem[];
  orgChart: IOrgChartNode;
  faqs: IFAQItem[];
  tasks: ITaskItem[];
  announcements: IAnnouncementItem[];
  poll?: IPollItem;
  siteUrl?: string;
  onNavigateHome: () => void;
  onTaskToggle?: (taskId: string | number, isCompleted: boolean) => void;
  userPermissions?: IUserPermissions;
}

export const DedicatedView: React.FC<IDedicatedViewProps> = ({
  route,
  currentUser,
  news,
  events,
  documentLibraries,
  orgChart,
  faqs,
  tasks,
  announcements,
  poll,
  siteUrl = '#',
  onNavigateHome,
  onTaskToggle,
  userPermissions
}) => {
  const [searchFilter, setSearchFilter] = React.useState('');
  const [selectedFaqCat, setSelectedFaqCat] = React.useState('All');
  const [activeFaqId, setActiveFaqId] = React.useState<string | number | null>(null);

  const normalizedRoute = route.toLowerCase().replace(/^#\/?/, '');

  // Render different views based on normalizedRoute
  const renderContent = (): React.ReactElement => {
    switch (normalizedRoute) {
      case 'news': {
        const filteredNews = news.filter((n) =>
          n.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
          (n.category && n.category.toLowerCase().includes(searchFilter.toLowerCase()))
        );

        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>Company News & Updates</h2>
                <p className={styles.viewSubtitle}>Stay informed with the latest stories, press releases, and announcements.</p>
              </div>
              <div className={styles.headerActionGroup}>
                <div className={styles.filterBox}>
                  <Icon iconName="Search" />
                  <input
                    type="text"
                    placeholder="Filter news..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className={styles.filterInput}
                  />
                </div>
                {userPermissions?.canAddItems && (
                  <a
                    href={`${siteUrl}/_layouts/15/CreatePage.aspx`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.createBtn}
                    title="Permission: addListItems / Full Control"
                  >
                    <Icon iconName="Add" />
                    <span>New News Post</span>
                  </a>
                )}
              </div>
            </div>

            <div className={styles.newsGrid}>
              {filteredNews.map((item) => (
                <div key={item.id} className={styles.newsFullCard}>
                  <img src={item.imageUrl} alt={item.title} className={styles.newsCardImg} />
                  <div className={styles.newsCardBody}>
                    <span className={styles.newsBadge}>{item.category || 'Company News'}</span>
                    <h3 className={styles.newsCardHeading}>{item.title}</h3>
                    {item.summary && <p className={styles.newsCardSummary}>{item.summary}</p>}
                    <div className={styles.newsCardFooter}>
                      <span className={styles.newsDate}>{item.publishDate}</span>
                      <div className={styles.newsStats}>
                        <span><Icon iconName="Heart" /> {item.likesCount}</span>
                        <span><Icon iconName="Comment" /> {item.commentsCount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'tasks': {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>My Action Items & Tasks</h2>
                <p className={styles.viewSubtitle}>Track, manage, and complete your assigned priorities.</p>
              </div>
              <div className={styles.headerActionGroup}>
                {userPermissions?.canAddItems && (
                  <a
                    href={`${siteUrl}/Lists/Intranet_Tasks/NewForm.aspx`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.createBtn}
                    title="Permission: addListItems"
                  >
                    <Icon iconName="Add" />
                    <span>Add Task</span>
                  </a>
                )}
                {!userPermissions?.canEditItems && (
                  <span className={styles.permBadge}>
                    <Icon iconName="Lock" /> Read-Only Mode
                  </span>
                )}
              </div>
            </div>

            <div className={styles.tasksFullList}>
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`${styles.taskRow} ${task.isCompleted ? styles.taskDone : ''}`}
                  onClick={() => {
                    if (userPermissions && !userPermissions.canEditItems) {
                      alert("Permission Required: Contributor permissions on list 'Intranet_Tasks' are required to check/uncheck tasks.");
                      return;
                    }
                    if (onTaskToggle) {
                      onTaskToggle(task.id, !task.isCompleted);
                    }
                  }}
                  title={userPermissions?.canEditItems ? "Click to toggle status" : "Read-only access"}
                >
                  <div className={styles.checkboxArea}>
                    <Icon iconName={task.isCompleted ? 'CompletedSolid' : 'CircleRing'} className={task.isCompleted ? styles.checkDone : styles.checkPending} />
                  </div>
                  <div className={styles.taskTextGroup}>
                    <span className={styles.taskTitleText}>{task.title}</span>
                    <span className={styles.taskDueDate}>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : task.dueLabel}</span>
                  </div>
                  <span className={`${styles.taskBadge} ${task.isDueToday ? styles.badgeUrgent : ''}`}>{task.dueLabel}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'calendar': {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>Company Events Calendar</h2>
                <p className={styles.viewSubtitle}>Upcoming town halls, webinars, training sessions, and workshops.</p>
              </div>
            </div>

            <div className={styles.eventsGrid}>
              {events.map((evt) => (
                <div key={evt.id} className={styles.eventFullCard}>
                  <div className={styles.eventDateBanner}>
                    <span className={styles.evMonth}>{evt.month}</span>
                    <span className={styles.evDay}>{evt.dayNumber}</span>
                    <span className={styles.evDayName}>{evt.dayOfWeek}</span>
                  </div>
                  <div className={styles.eventFullDetails}>
                    <h3 className={styles.evTitle}>{evt.title}</h3>
                    <p className={styles.evTime}><Icon iconName="Clock" /> {evt.timeRange}</p>
                    <p className={styles.evLoc}><Icon iconName="POI" /> {evt.location}</p>
                    <a href={evt.eventUrl || '#'} className={styles.evJoinBtn}>Join / RSVP</a>
                  </div>
                  {evt.imageUrl && (
                    <img src={evt.imageUrl} alt={evt.title} className={styles.evImage} />
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'documents':
      case 'docs': {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>Document Libraries & Files</h2>
                <p className={styles.viewSubtitle}>Browse corporate documentation, project assets, and company guidelines.</p>
              </div>
            </div>

            <div className={styles.docLibsGrid}>
              {documentLibraries.map((lib) => (
                <a key={lib.id} href={lib.url} className={styles.docLibCard} target="_blank" rel="noopener noreferrer">
                  <div className={styles.docLibIconBox}>
                    <Icon iconName="FabricFolder" className={styles.bigFolder} />
                  </div>
                  <div className={styles.docLibInfo}>
                    <h3 className={styles.docLibHeading}>{lib.title}</h3>
                    <span className={styles.docLibTime}>{lib.modifiedTime}</span>
                    <span className={styles.docLibAction}>Open in SharePoint &rarr;</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        );
      }

      case 'orgchart':
      case 'organization': {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>Organization Hierarchy</h2>
                <p className={styles.viewSubtitle}>Executive leadership and corporate reporting structure.</p>
              </div>
            </div>

            <div className={styles.orgFullTree}>
              <div className={styles.orgLeaderCard}>
                <img src={orgChart.photoUrl || ''} alt={orgChart.name} className={styles.orgAvatarBig} />
                <h3 className={styles.orgNameBig}>{orgChart.name}</h3>
                <span className={styles.orgRoleBig}>{orgChart.role}</span>
              </div>

              <div className={styles.orgConnectTree} />

              <div className={styles.orgReportsRow}>
                {(orgChart.reports || []).map((rep) => (
                  <div key={rep.id} className={styles.orgSubCard}>
                    <img src={rep.photoUrl || ''} alt={rep.name} className={styles.orgAvatarSmall} />
                    <h4 className={styles.orgNameSmall}>{rep.name}</h4>
                    <span className={styles.orgRoleSmall}>{rep.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case 'faqs':
      case 'helpdesk': {
        const categories = ['All', 'IT Support', 'HR', 'Policies', 'General'];
        const filteredFaqs = faqs.filter((f) => {
          const matchCat = selectedFaqCat === 'All' || f.category === selectedFaqCat;
          const matchSearch = f.question.toLowerCase().includes(searchFilter.toLowerCase()) ||
            f.answer.toLowerCase().includes(searchFilter.toLowerCase());
          return matchCat && matchSearch;
        });

        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>Helpdesk & FAQs</h2>
                <p className={styles.viewSubtitle}>Find instant answers to frequently asked questions or submit an IT support request.</p>
              </div>
              <div className={styles.filterBox}>
                <Icon iconName="Search" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className={styles.filterInput}
                />
              </div>
            </div>

            <div className={styles.catChipsRow}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.catChip} ${selectedFaqCat === cat ? styles.catActive : ''}`}
                  onClick={() => setSelectedFaqCat(cat)}
                  type="button"
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className={styles.faqsAccordionList}>
              {filteredFaqs.map((faq) => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <div key={faq.id} className={styles.faqAccordionItem}>
                    <button
                      className={styles.faqAccordHeader}
                      onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                      type="button"
                    >
                      <span className={styles.faqAccordQ}>{faq.question}</span>
                      <Icon iconName={isOpen ? 'ChevronUp' : 'ChevronDown'} />
                    </button>
                    {isOpen && (
                      <div className={styles.faqAccordBody}>
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case 'pages': {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>Site Pages</h2>
                <p className={styles.viewSubtitle}>Explore modern department pages, knowledge hubs, and project sites.</p>
              </div>
            </div>
            <div className={styles.genericInfoCard}>
              <Icon iconName="PageList" className={styles.genericBigIcon} />
              <h3>SharePoint Site Pages Directory</h3>
              <p>All modern SharePoint site pages are maintained in your Site Pages library.</p>
              <a href={`${siteUrl}/SitePages`} target="_blank" rel="noopener noreferrer" className={styles.primaryActionBtn}>
                Open Site Pages Library &rarr;
              </a>
            </div>
          </div>
        );
      }

      case 'approvals': {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>Approvals & Workflows</h2>
                <p className={styles.viewSubtitle}>Power Automate pending approvals, document sign-offs, and leave requests.</p>
              </div>
            </div>
            <div className={styles.genericInfoCard}>
              <Icon iconName="WorkFlow" className={styles.genericBigIcon} />
              <h3>Power Automate Approvals Hub</h3>
              <p>Review and approve pending requests directly inside Microsoft Teams or the Power Automate portal.</p>
              <a href="https://make.powerautomate.com/approvals/received" target="_blank" rel="noopener noreferrer" className={styles.primaryActionBtn}>
                Open Power Automate Approvals &rarr;
              </a>
            </div>
          </div>
        );
      }

      case 'recycle': {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.viewTitle}>SharePoint Recycle Bin</h2>
                <p className={styles.viewSubtitle}>Restore recently deleted items and documents.</p>
              </div>
            </div>
            <div className={styles.genericInfoCard}>
              <Icon iconName="RecycleBin" className={styles.genericBigIcon} />
              <h3>Recycle Bin Access</h3>
              <p>Items in the Recycle Bin are retained for 93 days in SharePoint Online.</p>
              <a href={`${siteUrl}/_layouts/15/AdminRecycleBin.aspx`} target="_blank" rel="noopener noreferrer" className={styles.primaryActionBtn}>
                Open Site Recycle Bin &rarr;
              </a>
            </div>
          </div>
        );
      }

      default: {
        return (
          <div className={styles.sectionWrapper}>
            <div className={styles.genericInfoCard}>
              <Icon iconName="ExploreContent" className={styles.genericBigIcon} />
              <h3>Section: {normalizedRoute.toUpperCase()}</h3>
              <p>You have navigated to the <code>#{normalizedRoute}</code> route.</p>
              <button type="button" onClick={onNavigateHome} className={styles.primaryActionBtn}>
                &larr; Return to Dashboard
              </button>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className={styles.dedicatedViewContainer}>
      {/* Top Breadcrumb with Back Navigation */}
      <div className={styles.breadcrumbBar}>
        <button type="button" onClick={onNavigateHome} className={styles.backBtn}>
          <Icon iconName="Back" className={styles.backIcon} />
          <span>&larr; Back to Dashboard</span>
        </button>
        <span className={styles.crumbSeparator}>/</span>
        <span className={styles.currentCrumb}>
          {normalizedRoute.charAt(0).toUpperCase() + normalizedRoute.slice(1)}
        </span>
      </div>

      {renderContent()}
    </div>
  );
};

