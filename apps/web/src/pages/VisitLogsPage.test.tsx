import { render, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { useVisitLogFilters } from '../features/visit-logs/hooks/useVisitLogFilters';
import { VisitLogsPage } from './VisitLogsPage';

const setPage = vi.fn();
const refetch = vi.fn();
const prefetchQuery = vi.fn();
const clearPage = vi.fn();
const clearPageSize = vi.fn();
const clearPinnedOnly = vi.fn();
const clearQuery = vi.fn();
const clearSort = vi.fn();
let lastVisitLogsScreenProps: {
  hasActiveFilters: boolean;
  onClearPage: () => void;
  onClearPageSize: () => void;
  onClearPinnedOnly: () => void;
  onClearQuery: () => void;
  onClearSort: () => void;
  onPrefetchDetails: (visitLogId: string) => void;
  onQuickShowAll: () => void;
  onQuickShowPinned: () => void;
  onResetFilters: () => void;
  onRetry: () => void;
} | null = null;
const resetFilters = vi.fn();
const setPinnedOnly = vi.fn();
const setSort = vi.fn();
const showAll = vi.fn();

vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual<typeof import('@tanstack/react-query')>(
    '@tanstack/react-query',
  );

  return {
    ...actual,
    useQueryClient: () => ({
      prefetchQuery,
    }),
  };
});

vi.mock('../features/visit-logs/hooks/useVisitLogFilters', () => ({
  useVisitLogFilters: (): ReturnType<typeof useVisitLogFilters> => ({
    filters: {
      page: 99,
      pageSize: 2,
      pinnedOnly: false,
      query: '',
      sort: 'latest',
    },
    hasActiveFilters: true,
    clearPage,
    clearPageSize,
    clearPinnedOnly,
    clearQuery,
    clearSort,
    resetFilters,
    setPage,
    setPageSize: vi.fn(),
    setPinnedOnly,
    setQuery: vi.fn(),
    setSort,
    showAll,
  }),
}));

vi.mock('../features/visit-logs/hooks/useVisitLogs', () => ({
  useVisitLogs: () => ({
    data: {
      items: [],
      page: 2,
      pageSize: 2,
      totalCount: 3,
      totalPages: 2,
    },
    isError: false,
    isLoading: false,
    refetch,
  }),
}));

vi.mock('../features/visit-logs/components/VisitLogsScreen', () => ({
  VisitLogsScreen: (props: {
    hasActiveFilters: boolean;
    onClearPage: () => void;
    onClearPageSize: () => void;
    onClearPinnedOnly: () => void;
    onClearQuery: () => void;
    onClearSort: () => void;
    onPrefetchDetails: (visitLogId: string) => void;
    onQuickShowAll: () => void;
    onQuickShowPinned: () => void;
    onResetFilters: () => void;
    onRetry: () => void;
  }) => {
    lastVisitLogsScreenProps = props;
    return null;
  },
}));

describe('VisitLogsPage', () => {
  it('clamps the current page to the server-backed page response', async () => {
    render(
      <MemoryRouter initialEntries={['/visit-logs?page=99']}>
        <VisitLogsPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(setPage).toHaveBeenCalledWith(2, { replace: true });
    });
  });

  it('passes a retry handler that triggers the visit logs refetch', async () => {
    lastVisitLogsScreenProps = null;

    render(
      <MemoryRouter initialEntries={['/visit-logs']}>
        <VisitLogsPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(lastVisitLogsScreenProps).not.toBeNull();
    });

    if (!lastVisitLogsScreenProps) {
      throw new Error('VisitLogsScreen props were not captured.');
    }

    const props = lastVisitLogsScreenProps as {
      hasActiveFilters: boolean;
      onClearPage: () => void;
      onClearPageSize: () => void;
      onClearPinnedOnly: () => void;
      onClearQuery: () => void;
      onClearSort: () => void;
      onPrefetchDetails: (visitLogId: string) => void;
      onQuickShowAll: () => void;
      onQuickShowPinned: () => void;
      onResetFilters: () => void;
      onRetry: () => void;
    };

    props.onRetry();

    expect(refetch).toHaveBeenCalled();
  });

  it('passes a detail prefetch handler that warms the detail query cache', async () => {
    lastVisitLogsScreenProps = null;
    prefetchQuery.mockClear();

    render(
      <MemoryRouter initialEntries={['/visit-logs']}>
        <VisitLogsPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(lastVisitLogsScreenProps).not.toBeNull();
    });

    if (!lastVisitLogsScreenProps) {
      throw new Error('VisitLogsScreen props were not captured.');
    }

    const props = lastVisitLogsScreenProps as {
      hasActiveFilters: boolean;
      onClearPage: () => void;
      onClearPageSize: () => void;
      onClearPinnedOnly: () => void;
      onClearQuery: () => void;
      onClearSort: () => void;
      onPrefetchDetails: (visitLogId: string) => void;
      onResetFilters: () => void;
      onRetry: () => void;
    };

    props.onPrefetchDetails('visit-log-1');

    expect(prefetchQuery).toHaveBeenCalled();
  });

  it('passes a reset handler and active filter state through to the screen', async () => {
    lastVisitLogsScreenProps = null;
    resetFilters.mockClear();

    render(
      <MemoryRouter initialEntries={['/visit-logs']}>
        <VisitLogsPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(lastVisitLogsScreenProps).not.toBeNull();
    });

    if (!lastVisitLogsScreenProps) {
      throw new Error('VisitLogsScreen props were not captured.');
    }

    const props = lastVisitLogsScreenProps as {
      hasActiveFilters: boolean;
      onClearPage: () => void;
      onClearPageSize: () => void;
      onClearPinnedOnly: () => void;
      onClearQuery: () => void;
      onClearSort: () => void;
      onPrefetchDetails: (visitLogId: string) => void;
      onQuickShowAll: () => void;
      onQuickShowPinned: () => void;
      onResetFilters: () => void;
      onRetry: () => void;
    };

    expect(props.hasActiveFilters).toBe(true);

    props.onResetFilters();

    expect(resetFilters).toHaveBeenCalled();
  });

  it('passes individual filter clear handlers through to the screen', async () => {
    lastVisitLogsScreenProps = null;
    clearQuery.mockClear();

    render(
      <MemoryRouter initialEntries={['/visit-logs']}>
        <VisitLogsPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(lastVisitLogsScreenProps).not.toBeNull();
    });

    if (!lastVisitLogsScreenProps) {
      throw new Error('VisitLogsScreen props were not captured.');
    }

    const props = lastVisitLogsScreenProps as {
      hasActiveFilters: boolean;
      onClearPage: () => void;
      onClearPageSize: () => void;
      onClearPinnedOnly: () => void;
      onClearQuery: () => void;
      onClearSort: () => void;
      onPrefetchDetails: (visitLogId: string) => void;
      onQuickShowAll: () => void;
      onQuickShowPinned: () => void;
      onResetFilters: () => void;
      onRetry: () => void;
    };

    props.onClearQuery();

    expect(clearQuery).toHaveBeenCalled();
  });

  it('wires quick filter actions to the visit logs screen', async () => {
    lastVisitLogsScreenProps = null;
    setPinnedOnly.mockClear();
    setSort.mockClear();
    showAll.mockClear();

    render(
      <MemoryRouter initialEntries={['/visit-logs']}>
        <VisitLogsPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(lastVisitLogsScreenProps).not.toBeNull();
    });

    if (!lastVisitLogsScreenProps) {
      throw new Error('VisitLogsScreen props were not captured.');
    }

    const props = lastVisitLogsScreenProps as {
      hasActiveFilters: boolean;
      onClearPage: () => void;
      onClearPageSize: () => void;
      onClearPinnedOnly: () => void;
      onClearQuery: () => void;
      onClearSort: () => void;
      onPrefetchDetails: (visitLogId: string) => void;
      onQuickShowAll: () => void;
      onQuickShowPinned: () => void;
      onResetFilters: () => void;
      onRetry: () => void;
    };

    props.onQuickShowAll();
    expect(showAll).toHaveBeenCalledTimes(1);
    expect(setPinnedOnly).not.toHaveBeenCalled();
    expect(setSort).not.toHaveBeenCalled();

    props.onQuickShowPinned();
    expect(setPinnedOnly).toHaveBeenCalledExactlyOnceWith(true);
  });
});
