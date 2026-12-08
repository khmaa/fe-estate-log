import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { VisitLogCard } from './VisitLogCard';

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

describe('VisitLogCard', () => {
  it('renders visit log details and pinned badge', () => {
    render(
      <VisitLogCard
        log={visitLog}
        onDuplicateDraft={vi.fn()}
        onOpenDetails={vi.fn()}
        onPrefetchDetails={vi.fn()}
      />,
    );

    const card = screen.getByRole('article', { name: visitLog.title });
    expect(
      within(card).getByRole('heading', { name: visitLog.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('group', {
        name: 'Badges for Samsung-dong river-view apartment',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Pinned')).toBeInTheDocument();
    expect(screen.getByText('District').tagName).toBe('DT');
    expect(screen.getByText('Gangnam-gu').tagName).toBe('DD');
    expect(screen.getByText('Price').tagName).toBe('DT');
    expect(screen.getByText('KRW 1.28B').tagName).toBe('DD');
    expect(screen.getByText('Visited').tagName).toBe('DT');
    const visitDate = screen.getByText('Mar 27, 2026', { selector: 'time' });
    expect(visitDate).toHaveAttribute('datetime', visitLog.visitedAt);
    expect(visitDate.parentElement?.tagName).toBe('DD');
    expect(document.querySelectorAll('dl')).toHaveLength(1);
    expect(document.querySelectorAll('dt')).toHaveLength(3);
    expect(document.querySelectorAll('dd')).toHaveLength(3);
    expect(screen.getByText('Handled by Minji Park')).toBeInTheDocument();
  });

  it('opens details from the card action button', () => {
    const handleOpenDetails = vi.fn();

    render(
      <VisitLogCard
        log={visitLog}
        onDuplicateDraft={vi.fn()}
        onOpenDetails={handleOpenDetails}
        onPrefetchDetails={vi.fn()}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Review note for Samsung-dong river-view apartment',
      }),
    );

    expect(handleOpenDetails).toHaveBeenCalledWith('visit-log-1');
  });

  it('opens details from the dropdown action', async () => {
    const handleOpenDetails = vi.fn();

    render(
      <VisitLogCard
        log={visitLog}
        onDuplicateDraft={vi.fn()}
        onOpenDetails={handleOpenDetails}
        onPrefetchDetails={vi.fn()}
      />,
    );

    fireEvent.pointerDown(
      screen.getByRole('button', {
        name: 'Actions for Samsung-dong river-view apartment',
      }),
    );
    fireEvent.click(
      await screen.findByRole('menuitem', {
        name: 'Open details for Samsung-dong river-view apartment',
      }),
    );

    expect(handleOpenDetails).toHaveBeenCalledWith('visit-log-1');
  });

  it('forwards duplicate draft actions from the dropdown', async () => {
    const handleDuplicateDraft = vi.fn();

    render(
      <VisitLogCard
        log={visitLog}
        onDuplicateDraft={handleDuplicateDraft}
        onOpenDetails={vi.fn()}
        onPrefetchDetails={vi.fn()}
      />,
    );

    fireEvent.pointerDown(
      screen.getByRole('button', {
        name: 'Actions for Samsung-dong river-view apartment',
      }),
    );
    fireEvent.click(
      await screen.findByRole('menuitem', {
        name: 'Duplicate draft for Samsung-dong river-view apartment',
      }),
    );

    expect(handleDuplicateDraft).toHaveBeenCalledWith(visitLog);
  });

  it('does not render unsupported archive actions', async () => {
    render(
      <VisitLogCard
        log={visitLog}
        onDuplicateDraft={vi.fn()}
        onOpenDetails={vi.fn()}
        onPrefetchDetails={vi.fn()}
      />,
    );

    fireEvent.pointerDown(
      screen.getByRole('button', {
        name: 'Actions for Samsung-dong river-view apartment',
      }),
    );

    expect(
      await screen.findByRole('menuitem', {
        name: 'Open details for Samsung-dong river-view apartment',
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: 'Archive record' })).toBe(
      null,
    );
  });

  it('prefetches detail data from hover and focus interactions', async () => {
    const handlePrefetchDetails = vi.fn();

    render(
      <VisitLogCard
        log={visitLog}
        onDuplicateDraft={vi.fn()}
        onOpenDetails={vi.fn()}
        onPrefetchDetails={handlePrefetchDetails}
      />,
    );

    fireEvent.mouseEnter(
      screen.getByRole('button', {
        name: 'Review note for Samsung-dong river-view apartment',
      }),
    );
    fireEvent.focus(
      screen.getByRole('button', {
        name: 'Review note for Samsung-dong river-view apartment',
      }),
    );
    fireEvent.pointerDown(
      screen.getByRole('button', {
        name: 'Actions for Samsung-dong river-view apartment',
      }),
    );
    fireEvent.focus(
      await screen.findByRole('menuitem', {
        name: 'Open details for Samsung-dong river-view apartment',
      }),
    );

    expect(handlePrefetchDetails).toHaveBeenCalledWith('visit-log-1');
  });
});
