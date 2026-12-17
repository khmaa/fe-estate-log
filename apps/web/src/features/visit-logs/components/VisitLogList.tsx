import { EmptyState, EmptyStateAction } from '@shared-ui/core';
import { useTranslation } from 'react-i18next';
import type { VisitLog } from '../types/visitLog';
import { VisitLogCard } from './VisitLogCard';
import { VisitLogListSkeleton } from './VisitLogListSkeleton';
import { VisitLogPagination } from './VisitLogPagination';

type VisitLogListProps = {
  isError: boolean;
  isLoading: boolean;
  logs: VisitLog[];
  onCreateFirstLog: () => void;
  onDuplicateDraft: (visitLog: VisitLog) => void;
  onOpenDetails: (visitLogId: string) => void;
  onPrefetchDetails: (visitLogId: string) => void;
  onPageChange: (page: number) => void;
  onResetResultFilters?: () => void;
  onRetry: () => void;
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

const VisitLogList = ({
  isError,
  isLoading,
  logs,
  onCreateFirstLog,
  onDuplicateDraft,
  onOpenDetails,
  onPrefetchDetails,
  onPageChange,
  onResetResultFilters,
  onRetry,
  page,
  pageSize,
  totalCount,
  totalPages,
}: VisitLogListProps) => {
  const { t } = useTranslation();

  if (isLoading) {
    return <VisitLogListSkeleton />;
  }

  if (isError) {
    return (
      <EmptyState
        aria-label={t('visitLogs.list.error.title')}
        badge={t('visitLogs.list.error.badge')}
        title={t('visitLogs.list.error.title')}
        description={t('visitLogs.list.error.description')}
        role="region"
        action={
          <EmptyStateAction onClick={onRetry}>
            {t('visitLogs.list.error.action')}
          </EmptyStateAction>
        }
      />
    );
  }

  if (logs.length === 0) {
    const title = onResetResultFilters
      ? t('visitLogs.list.empty.title')
      : t('visitLogs.list.noRecords.title');

    return (
      <EmptyState
        aria-label={title}
        badge={
          onResetResultFilters ? t('visitLogs.list.empty.badge') : undefined
        }
        title={title}
        description={
          onResetResultFilters
            ? t('visitLogs.list.empty.description')
            : t('visitLogs.list.noRecords.description')
        }
        role="region"
        action={
          <EmptyStateAction onClick={onResetResultFilters ?? onCreateFirstLog}>
            {onResetResultFilters
              ? t('visitLogs.filters.reset')
              : t('visitLogs.list.empty.action')}
          </EmptyStateAction>
        }
      />
    );
  }

  return (
    <div
      aria-label={t('visitLogs.list.resultsLabel')}
      className="grid gap-6"
      role="region"
    >
      <ul className="grid list-none gap-6" role="list">
        {logs.map((log) => (
          <li key={log.id}>
            <VisitLogCard
              log={log}
              onDuplicateDraft={onDuplicateDraft}
              onOpenDetails={onOpenDetails}
              onPrefetchDetails={onPrefetchDetails}
            />
          </li>
        ))}
      </ul>
      <VisitLogPagination
        page={page}
        pageSize={pageSize}
        totalCount={totalCount}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export { VisitLogList };
