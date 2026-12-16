import { render, screen, within } from '@testing-library/react';
import {
  createMemoryRouter,
  RouterProvider,
  type RouteObject,
} from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '../app/AppProviders';
import { RouteErrorPage } from './RouteErrorPage';

const renderRouteError = (routes: RouteObject[], initialEntry = '/') => {
  const router = createMemoryRouter(routes, {
    initialEntries: [initialEntry],
  });

  return render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  );
};

describe('RouteErrorPage', () => {
  it('renders a route response failure', async () => {
    renderRouteError([
      {
        path: '/',
        loader: () => {
          throw new Response(null, {
            status: 503,
            statusText: 'Service Unavailable',
          });
        },
        element: <div>ok</div>,
        errorElement: <RouteErrorPage />,
      },
    ]);

    expect(
      await screen.findByRole('heading', {
        name: 'Route failed to render',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/^503$/)).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: 'Route failed to render' }),
    ).toHaveAccessibleDescription(
      'The route returned 503 Service Unavailable before the page could render normally. Return to a stable page and try again.',
    );
  });

  it('renders a generic route error fallback', async () => {
    renderRouteError([
      {
        path: '/',
        element: <div>ok</div>,
        errorElement: <RouteErrorPage />,
        children: [
          {
            path: '/',
            loader: () => {
              throw new Error('boom');
            },
            element: <div>broken</div>,
          },
        ],
      },
    ]);

    expect(
      await screen.findByRole('heading', {
        name: 'Route failed to render',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/^500$/)).toBeInTheDocument();
    const main = screen.getByRole('main', { name: 'Route failed to render' });
    expect(main).toHaveFocus();
    expect(main).toHaveAttribute('tabindex', '-1');
    expect(main).toHaveAccessibleDescription(
      'The current route failed before the page could render normally. Return to a stable page and try again.',
    );
    const recovery = screen.getByRole('navigation', { name: 'Error recovery' });
    for (const [name, href] of [
      ['Go to visit logs', '/visit-logs'],
      ['Open showcase', '/showcase'],
    ]) {
      const link = within(recovery).getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveClass(
        'focus-visible:outline',
        'focus-visible:outline-focus',
        'motion-reduce:transition-none',
      );
    }
  });
});
