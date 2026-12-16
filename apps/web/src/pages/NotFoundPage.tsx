import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@shared-ui/core';
import { useTranslation } from 'react-i18next';
import { ErrorPageMain } from '../app/components/ErrorPageMain';
import { ErrorRecoveryNavigation } from '../app/components/ErrorRecoveryNavigation';

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <ErrorPageMain
      describedBy="not-found-page-description"
      labelledBy="not-found-page-title"
      className="min-h-[calc(100vh-89px)] px-6 py-16"
    >
      <section className="mx-auto flex max-w-3xl flex-col gap-8">
        <Card className="overflow-hidden">
          <CardHeader className="gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="warning">404</Badge>
              <Badge variant="secondary">{t('notFound.badge')}</Badge>
            </div>
            <CardTitle as="h1" id="not-found-page-title">
              {t('notFound.title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p
              id="not-found-page-description"
              className="text-sm leading-6 text-muted-foreground"
            >
              {t('notFound.description')}
            </p>
            <ErrorRecoveryNavigation />
          </CardContent>
        </Card>
      </section>
    </ErrorPageMain>
  );
};

export { NotFoundPage };
