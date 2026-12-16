import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@shared-ui/core';
import { useTranslation } from 'react-i18next';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { ErrorPageMain } from '../app/components/ErrorPageMain';
import { ErrorRecoveryNavigation } from '../app/components/ErrorRecoveryNavigation';

const RouteErrorPage = () => {
  const { t } = useTranslation();
  const error = useRouteError();

  const status = isRouteErrorResponse(error) ? String(error.status) : '500';
  const description = isRouteErrorResponse(error)
    ? t('routeError.responseDescription', {
        status: error.status,
        statusText: error.statusText,
      })
    : t('routeError.description');

  return (
    <ErrorPageMain
      describedBy="route-error-page-description"
      labelledBy="route-error-page-title"
      className="min-h-screen px-6 py-16"
    >
      <section className="mx-auto flex max-w-3xl flex-col gap-8">
        <Card className="overflow-hidden">
          <CardHeader className="gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="warning">{status}</Badge>
              <Badge variant="secondary">{t('routeError.badge')}</Badge>
            </div>
            <CardTitle as="h1" id="route-error-page-title">
              {t('routeError.title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p
              id="route-error-page-description"
              className="text-sm leading-6 text-muted-foreground"
            >
              {description}
            </p>
            <ErrorRecoveryNavigation />
          </CardContent>
        </Card>
      </section>
    </ErrorPageMain>
  );
};

export { RouteErrorPage };
