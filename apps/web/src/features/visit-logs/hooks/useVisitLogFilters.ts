import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { VisitLogSort } from '../types/visitLog';
import {
  buildVisitLogSearchParams,
  parseVisitLogFilters,
} from '../utils/visitLogFilterSearchParams';
import {
  defaultVisitLogFilters,
  hasActiveVisitLogFilters,
  isDefaultVisitLogSort,
} from '../utils/visitLogFilters';

const useVisitLogFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(
    () => parseVisitLogFilters(searchParams),
    [searchParams],
  );

  const hasActiveFilters = hasActiveVisitLogFilters(filters);

  const updateSearchParams = (
    updates: {
      page?: number;
      pageSize?: number;
      pinnedOnly?: boolean;
      query?: string;
      sort?: VisitLogSort;
    },
    { replace = true } = {},
  ) => {
    setSearchParams(buildVisitLogSearchParams(searchParams, updates), {
      replace,
    });
  };

  return {
    filters,
    hasActiveFilters,
    resetFilters: () =>
      setSearchParams(new URLSearchParams(), { replace: !hasActiveFilters }),
    clearPage: () => updateSearchParams({ page: defaultVisitLogFilters.page }),
    clearPageSize: () =>
      updateSearchParams({ pageSize: defaultVisitLogFilters.pageSize }),
    clearPinnedOnly: () =>
      updateSearchParams({ pinnedOnly: defaultVisitLogFilters.pinnedOnly }),
    clearQuery: () =>
      updateSearchParams({ query: defaultVisitLogFilters.query }),
    clearSort: () => updateSearchParams({ sort: defaultVisitLogFilters.sort }),
    setPage: (page: number, { replace = false } = {}) =>
      updateSearchParams({ page }, { replace }),
    setPageSize: (pageSize: number) =>
      updateSearchParams({ pageSize }, { replace: false }),
    setPinnedOnly: (pinnedOnly: boolean) =>
      updateSearchParams(
        { pinnedOnly },
        { replace: pinnedOnly === filters.pinnedOnly },
      ),
    setQuery: (query: string) => updateSearchParams({ query }),
    setSort: (sort: VisitLogSort) =>
      updateSearchParams({ sort }, { replace: false }),
    showAll: () =>
      updateSearchParams(
        {
          pinnedOnly: defaultVisitLogFilters.pinnedOnly,
          sort: defaultVisitLogFilters.sort,
        },
        { replace: !filters.pinnedOnly && isDefaultVisitLogSort(filters.sort) },
      ),
  };
};

export { useVisitLogFilters };
