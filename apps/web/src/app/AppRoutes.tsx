import { lazy, Suspense, type ReactNode } from 'react';
import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
} from 'react-router-dom';
import { RouteErrorPage } from '../pages/RouteErrorPage';
import { RouteLoadingFallback } from './components/RouteLoadingFallback';
import { RouteTitle } from './components/RouteTitle';
import { AppShell } from './layouts/AppShell';

const NotFoundPage = lazy(async () => {
  const module = await import('../pages/NotFoundPage');
  return { default: module.NotFoundPage };
});

const ShowcasePage = lazy(async () => {
  const module = await import('../pages/ShowcasePage');
  return { default: module.ShowcasePage };
});

const VisitLogDetailPage = lazy(async () => {
  const module = await import('../pages/VisitLogDetailPage');
  return { default: module.VisitLogDetailPage };
});

const VisitLogsPage = lazy(async () => {
  const module = await import('../pages/VisitLogsPage');
  return { default: module.VisitLogsPage };
});

const withRouteSuspense = (titleKey: string, element: ReactNode) => (
  <RouteTitle titleKey={titleKey}>
    <Suspense fallback={<RouteLoadingFallback />}>{element}</Suspense>
  </RouteTitle>
);

const appRoutes = createRoutesFromElements(
  <Route
    element={<AppShell />}
    errorElement={
      <RouteTitle titleKey="routeError.title">
        <RouteErrorPage />
      </RouteTitle>
    }
  >
    <Route path="/" element={<Navigate to="/visit-logs" replace />} />
    <Route
      path="/visit-logs"
      element={withRouteSuspense('app.nav.visitLogs', <VisitLogsPage />)}
    />
    <Route
      path="/visit-logs/:visitLogId"
      element={
        <Suspense
          fallback={
            <RouteTitle titleKey="pageTitles.visitLogDetail">
              <RouteLoadingFallback />
            </RouteTitle>
          }
        >
          <VisitLogDetailPage />
        </Suspense>
      }
    />
    <Route
      path="/showcase"
      element={withRouteSuspense('app.nav.showcase', <ShowcasePage />)}
    />
    <Route
      path="*"
      element={withRouteSuspense('notFound.title', <NotFoundPage />)}
    />
  </Route>,
);

const createAppRouter = () => createBrowserRouter(appRoutes);

export { appRoutes, createAppRouter };
