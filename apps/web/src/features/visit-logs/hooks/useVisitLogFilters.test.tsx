import { act, renderHook } from '@testing-library/react';
import type React from 'react';
import {
  MemoryRouter,
  Route,
  Routes,
  useNavigationType,
} from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { useVisitLogFilters } from './useVisitLogFilters';

const createWrapper =
  (initialEntry: string) =>
  ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="*" element={children} />
      </Routes>
    </MemoryRouter>
  );

describe('useVisitLogFilters', () => {
  it('reads the initial filter state from the search params', () => {
    const { result } = renderHook(() => useVisitLogFilters(), {
      wrapper: createWrapper('/?query=gangnam&sort=district&pinned=true'),
    });

    expect(result.current.filters).toEqual({
      page: 1,
      pageSize: 2,
      pinnedOnly: true,
      query: 'gangnam',
      sort: 'district',
    });
  });

  it('falls back to the default sort for invalid query strings', () => {
    const { result } = renderHook(() => useVisitLogFilters(), {
      wrapper: createWrapper('/?sort=invalid&pageSize=999'),
    });

    expect(result.current.filters.sort).toBe('latest');
    expect(result.current.filters.page).toBe(1);
    expect(result.current.filters.pageSize).toBe(2);
  });

  it.each([
    ['/?pinned=true', 'PUSH'],
    ['/?sort=oldest', 'PUSH'],
    ['/?page=2', 'PUSH'],
    ['/?query=gangnam', 'REPLACE'],
  ])(
    'uses %s as the starting URL for All and navigates with %s',
    (url, action) => {
      const { result } = renderHook(
        () => ({
          filters: useVisitLogFilters(),
          navigation: useNavigationType(),
        }),
        { wrapper: createWrapper(url) },
      );

      act(() => {
        result.current.filters.showAll();
      });

      expect(result.current.filters.filters.page).toBe(1);
      expect(result.current.navigation).toBe(action);
    },
  );

  it.each([
    ['/', 'latest', 'REPLACE'],
    ['/?sort=oldest&query=gangnam', 'oldest', 'REPLACE'],
    ['/?sort=district&page=2', 'district', 'PUSH'],
    ['/?sort=oldest', 'latest', 'PUSH'],
  ] as const)(
    'navigates with %s as the starting URL for sort %s using %s',
    (url, sort, action) => {
      const { result } = renderHook(
        () => ({ ...useVisitLogFilters(), navigation: useNavigationType() }),
        { wrapper: createWrapper(url) },
      );

      act(() => result.current.setSort(sort));

      expect(result.current.navigation).toBe(action);
      expect(result.current.filters.sort).toBe(sort);
      expect(result.current.filters.page).toBe(1);
    },
  );

  it('updates and clears query string filters through the setter helpers', () => {
    const { result } = renderHook(() => useVisitLogFilters(), {
      wrapper: createWrapper(
        '/?query=gangnam&sort=district&pinned=true&page=3',
      ),
    });

    act(() => {
      result.current.setPinnedOnly(false);
    });

    expect(result.current.filters.pinnedOnly).toBe(false);
    expect(result.current.filters.page).toBe(1);

    act(() => {
      result.current.setQuery('  mapo  ');
    });

    expect(result.current.filters.query).toBe('mapo');

    act(() => {
      result.current.setSort('oldest');
    });

    expect(result.current.filters.sort).toBe('oldest');

    act(() => {
      result.current.setQuery('   ');
    });

    expect(result.current.filters.query).toBe('');

    act(() => {
      result.current.setSort('latest');
    });

    expect(result.current.filters).toEqual({
      page: 1,
      pageSize: 2,
      pinnedOnly: false,
      query: '',
      sort: 'latest',
    });
  });

  it('updates and clears the page through the setter helper', () => {
    const { result } = renderHook(() => useVisitLogFilters(), {
      wrapper: createWrapper('/?page=2'),
    });

    expect(result.current.filters.page).toBe(2);

    act(() => {
      result.current.setPage(4);
    });

    expect(result.current.filters.page).toBe(4);

    act(() => {
      result.current.setPage(1);
    });

    expect(result.current.filters.page).toBe(1);
  });

  it('updates page size and resets the page back to 1', () => {
    const { result } = renderHook(() => useVisitLogFilters(), {
      wrapper: createWrapper('/?page=3&pageSize=5'),
    });

    expect(result.current.filters.pageSize).toBe(5);

    act(() => {
      result.current.setPageSize(10);
    });

    expect(result.current.filters.pageSize).toBe(10);
    expect(result.current.filters.page).toBe(1);

    act(() => {
      result.current.setPageSize(2);
    });

    expect(result.current.filters.pageSize).toBe(2);
    expect(result.current.filters.page).toBe(1);
  });

  it('reports active filters and clears the query string back to defaults', () => {
    const { result } = renderHook(
      () => ({ ...useVisitLogFilters(), navigation: useNavigationType() }),
      {
        wrapper: createWrapper(
          '/?query=gangnam&sort=district&pinned=true&page=2&pageSize=5',
        ),
      },
    );

    expect(result.current.hasActiveFilters).toBe(true);

    act(() => {
      result.current.resetFilters();
    });

    expect(result.current.navigation).toBe('PUSH');
    expect(result.current.hasActiveFilters).toBe(false);
    expect(result.current.filters).toEqual({
      page: 1,
      pageSize: 2,
      pinnedOnly: false,
      query: '',
      sort: 'latest',
    });

    act(() => {
      result.current.resetFilters();
    });

    expect(result.current.navigation).toBe('REPLACE');
  });

  it.each([
    ['clearQuery', '/?query=gangnam'],
    ['clearSort', '/?sort=oldest'],
    ['clearPinnedOnly', '/?pinned=true'],
    ['clearPage', '/?page=2'],
    ['clearPageSize', '/?pageSize=5'],
  ] as const)(
    'adds history only for an active filter chip: %s',
    (clear, url) => {
      const { result } = renderHook(
        () => ({ ...useVisitLogFilters(), navigation: useNavigationType() }),
        { wrapper: createWrapper(url) },
      );

      act(() => result.current[clear]());
      expect(result.current.navigation).toBe('PUSH');
      expect(result.current.hasActiveFilters).toBe(false);

      act(() => result.current[clear]());
      expect(result.current.navigation).toBe('REPLACE');
    },
  );

  it('replaces history when typing a query', () => {
    const { result } = renderHook(
      () => ({ ...useVisitLogFilters(), navigation: useNavigationType() }),
      { wrapper: createWrapper('/') },
    );

    act(() => result.current.setQuery('gangnam'));
    expect(result.current.navigation).toBe('REPLACE');
  });

  it('clears each active filter back to its default state independently', () => {
    const { result } = renderHook(() => useVisitLogFilters(), {
      wrapper: createWrapper(
        '/?query=gangnam&sort=district&pinned=true&page=3&pageSize=5',
      ),
    });

    act(() => {
      result.current.clearQuery();
    });
    expect(result.current.filters.query).toBe('');
    expect(result.current.filters.sort).toBe('district');
    expect(result.current.filters.page).toBe(1);

    act(() => {
      result.current.clearSort();
    });
    expect(result.current.filters.sort).toBe('latest');

    act(() => {
      result.current.clearPinnedOnly();
    });
    expect(result.current.filters.pinnedOnly).toBe(false);

    act(() => {
      result.current.setPage(4);
      result.current.clearPage();
    });
    expect(result.current.filters.page).toBe(1);

    act(() => {
      result.current.clearPageSize();
    });
    expect(result.current.filters.pageSize).toBe(2);
  });
});
