import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { VisitLogDetailScreen } from './VisitLogDetailScreen';

const visitLog = {
  id: 'visit-log-1',
  title: 'Samsung-dong river-view apartment',
  district: 'Gangnam-gu',
  propertyType: 'apartment' as const,
  status: 'completed' as const,
  visitedAt: '2026-03-27T10:30:00.000Z',
  priceLabel: 'KRW 1.28B',
  agentName: 'Minji Park',
  isPinned: true,
  summary:
    'Strong sunlight and subway access, but the lobby and parking flow felt dated.',
};

describe('VisitLogDetailScreen', () => {
  it('renders a loading state before the visit log is ready', () => {
    render(
      <VisitLogDetailScreen
        errorType={null}
        isError={false}
        log={null}
        isLoading={true}
        onBack={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />,
    );

    expect(screen.getByTestId('visit-log-detail-skeleton')).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: 'Loading visit log detail' }),
    ).toHaveAttribute('aria-busy', 'true');
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Loading visit log detail');
    expect(status.closest('[aria-busy="true"]')).toBeNull();
  });

  it('renders a visit log detail view', () => {
    render(
      <VisitLogDetailScreen
        errorType={null}
        isError={false}
        log={visitLog}
        isLoading={false}
        onBack={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Samsung-dong river-view apartment',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('main', {
        name: 'Samsung-dong river-view apartment',
      }),
    ).toBeInTheDocument();
    expect(screen.queryByText('Handled by Minji Park')).toBeNull();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.getByText('Minji Park')).toBeInTheDocument();
  });

  it('renders an empty state when the visit log is missing', () => {
    render(
      <VisitLogDetailScreen
        errorType="not-found"
        isError={true}
        log={null}
        isLoading={false}
        onBack={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Visit log not found', level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: 'Visit log not found' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Back to visit logs' }),
    ).toBeInTheDocument();
  });

  it('renders an error state when the detail request fails', () => {
    render(
      <VisitLogDetailScreen
        errorType="unknown"
        isError={true}
        log={null}
        isLoading={false}
        onBack={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', {
        name: 'Failed to load the visit log',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: 'Failed to load the visit log' }),
    ).toBeInTheDocument();
  });

  it('forwards action button clicks', () => {
    const onBack = vi.fn();
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <VisitLogDetailScreen
        errorType={null}
        isError={false}
        log={visitLog}
        isLoading={false}
        onBack={onBack}
        onDelete={onDelete}
        onEdit={onEdit}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Back to visit logs' }));
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(onBack).toHaveBeenCalled();
    expect(onEdit).toHaveBeenCalled();
    expect(onDelete).toHaveBeenCalled();
  });

  it('disables edit and delete actions when detail interactions are locked', () => {
    render(
      <VisitLogDetailScreen
        errorType={null}
        isActionDisabled={true}
        isError={false}
        log={visitLog}
        isLoading={false}
        onBack={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: 'Edit' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled();
  });
});
