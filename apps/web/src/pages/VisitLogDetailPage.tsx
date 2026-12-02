import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { RouteTitle } from '../app/components/RouteTitle';
import { VisitLogDeleteDialog } from '../features/visit-logs/components/VisitLogDeleteDialog';
import { VisitLogDetailScreen } from '../features/visit-logs/components/VisitLogDetailScreen';
import { VisitLogEditDialog } from '../features/visit-logs/components/VisitLogEditDialog';
import { useVisitLogDetail } from '../features/visit-logs/hooks/useVisitLogDetail';
import { useVisitLogDetailFlow } from '../features/visit-logs/hooks/useVisitLogDetailFlow';

const VisitLogDetailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { visitLogId } = useParams();
  const { errorType, isError, isLoading, log } = useVisitLogDetail(visitLogId);
  const returnPath = `/visit-logs${location.search}`;
  const {
    handleBack,
    handleDeleted,
    handleUpdated,
    isActionDisabled,
    isDeleteDialogOpen,
    isEditDialogOpen,
    openDeleteDialog,
    openEditDialog,
    setDeleteDialogOpen,
    setEditDialogOpen,
  } = useVisitLogDetailFlow({ navigate, returnPath });

  const hasRequestError = isError && errorType === 'unknown';
  const titleKey = isLoading
    ? 'pageTitles.visitLogDetail'
    : hasRequestError
      ? 'visitLogs.detail.error.title'
      : 'visitLogs.detail.empty.title';

  return (
    <RouteTitle
      title={isLoading || hasRequestError ? undefined : log?.title}
      titleKey={titleKey}
    >
      <VisitLogDetailScreen
        errorType={errorType}
        isActionDisabled={isActionDisabled}
        isError={isError}
        log={log}
        isLoading={isLoading}
        onBack={handleBack}
        onEdit={openEditDialog}
        onDelete={openDeleteDialog}
      />

      <VisitLogEditDialog
        key={`${log?.id ?? 'empty'}-${isEditDialogOpen ? 'open' : 'closed'}`}
        log={log}
        open={isEditDialogOpen}
        onOpenChange={setEditDialogOpen}
        onUpdated={handleUpdated}
      />

      <VisitLogDeleteDialog
        log={log}
        open={isDeleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onDeleted={handleDeleted}
      />
    </RouteTitle>
  );
};

export { VisitLogDetailPage };
