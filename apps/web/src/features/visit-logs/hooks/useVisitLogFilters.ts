import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { VisitLogSort } from '../types/visitLog';
import {
  buildVisitLogSearchParams,
  parseVisitLogFilters,
  type VisitLogFilterUpdates,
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
    updates: VisitLogFilterUpdates,
    { replace = true } = {},
  ) => {
    setSearchParams(buildVisitLogSearchParams(searchParams, updates), {
      replace,
    });
  };

  const clearFilter = (key: keyof VisitLogFilterUpdates) => {
    const defaultValue = defaultVisitLogFilters[key];
    updateSearchParams(
      { [key]: defaultValue },
      { replace: filters[key] === defaultValue },
    );
  };

  return {
    filters,
    hasActiveFilters,
    resetFilters: () =>
      setSearchParams(new URLSearchParams(), { replace: !hasActiveFilters }),
    clearPage: () => clearFilter('page'),
    clearPageSize: () => clearFilter('pageSize'),
    clearPinnedOnly: () => clearFilter('pinnedOnly'),
    clearQuery: () => clearFilter('query'),
    clearSort: () => clearFilter('sort'),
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
      updateSearchParams(
        { sort },
        {
          replace:
            sort === filters.sort &&
            filters.page === defaultVisitLogFilters.page,
        },
      ),
    showAll: () =>
      updateSearchParams(
        {
          pinnedOnly: defaultVisitLogFilters.pinnedOnly,
          sort: defaultVisitLogFilters.sort,
        },
        {
          replace:
            !filters.pinnedOnly &&
            isDefaultVisitLogSort(filters.sort) &&
            filters.page === defaultVisitLogFilters.page,
        },
      ),
  };
};

export { useVisitLogFilters };
