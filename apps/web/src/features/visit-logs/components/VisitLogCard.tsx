import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@shared-ui/core';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import type { VisitLog } from '../types/visitLog';
import { formatVisitLogVisitedAt } from '../utils/formatVisitLogVisitedAt';
import {
  getVisitLogPropertyTypeLabel,
  getVisitLogStatusLabel,
} from '../utils/visitLogLabels';

const statusVariantMap = {
  completed: 'success',
  draft: 'secondary',
  scheduled: 'warning',
} as const;

type VisitLogCardProps = {
  log: VisitLog;
  onDuplicateDraft: (visitLog: VisitLog) => void;
  onOpenDetails: (visitLogId: string) => void;
  onPrefetchDetails: (visitLogId: string) => void;
};

const VisitLogCard = ({
  log,
  onDuplicateDraft,
  onOpenDetails,
  onPrefetchDetails,
}: VisitLogCardProps) => {
  const { i18n, t } = useTranslation();
  const titleId = useId();
  const handlePrefetchDetails = () => {
    onPrefetchDetails(log.id);
  };

  return (
    <Card aria-labelledby={titleId} className="overflow-hidden" role="article">
      <CardHeader className="gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div
              aria-label={t('visitLogs.card.badgesLabel', {
                title: log.title,
              })}
              className="flex flex-wrap items-center gap-2"
              role="group"
            >
              <Badge variant={statusVariantMap[log.status]}>
                {getVisitLogStatusLabel(t, log.status)}
              </Badge>
              <Badge variant="secondary">
                {getVisitLogPropertyTypeLabel(t, log.propertyType)}
              </Badge>
              {log.isPinned ? (
                <Badge>{t('visitLogs.detail.pinned')}</Badge>
              ) : null}
            </div>
            <CardTitle id={titleId} className="text-xl">
              {log.title}
            </CardTitle>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                aria-label={t('visitLogs.card.actionsLabel', {
                  title: log.title,
                })}
                variant="ghost"
              >
                {t('visitLogs.card.actions')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>
                {t('visitLogs.card.menuLabel')}
              </DropdownMenuLabel>
              <DropdownMenuItem
                aria-label={t('visitLogs.card.detailsLabel', {
                  title: log.title,
                })}
                onSelect={() => onOpenDetails(log.id)}
                onFocus={handlePrefetchDetails}
                onPointerMove={handlePrefetchDetails}
              >
                {t('visitLogs.card.details')}
              </DropdownMenuItem>
              <DropdownMenuItem
                aria-label={t('visitLogs.card.duplicateLabel', {
                  title: log.title,
                })}
                onSelect={() => onDuplicateDraft(log)}
              >
                {t('visitLogs.card.duplicate')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <dl className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
          <div>
            <dt className="font-semibold text-foreground">
              {t('visitLogs.card.fields.district')}
            </dt>
            <dd>{log.district}</dd>
          </div>
          <div>
            <dt className="font-semibold text-foreground">
              {t('visitLogs.card.fields.price')}
            </dt>
            <dd>{log.priceLabel}</dd>
          </div>
          <div>
            <dt className="font-semibold text-foreground">
              {t('visitLogs.card.fields.visited')}
            </dt>
            <dd>
              <time dateTime={log.visitedAt}>
                {formatVisitLogVisitedAt(log.visitedAt, i18n.resolvedLanguage)}
              </time>
            </dd>
          </div>
        </dl>
        <p className="text-sm leading-6 text-muted-foreground">{log.summary}</p>
        <div className="flex items-center justify-between gap-4 text-sm">
          <p className="text-muted-foreground">
            {t('visitLogs.card.handledBy', { name: log.agentName })}
          </p>
          <Button
            aria-label={t('visitLogs.card.reviewLabel', {
              title: log.title,
            })}
            variant="secondary"
            onClick={() => onOpenDetails(log.id)}
            onFocus={handlePrefetchDetails}
            onMouseEnter={handlePrefetchDetails}
          >
            {t('visitLogs.card.review')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export { VisitLogCard };
