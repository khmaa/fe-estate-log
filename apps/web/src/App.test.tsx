import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { AppProviders } from './app/AppProviders';
import { resetVisitLogsMock } from './features/visit-logs/mocks/visitLogs.data';

const renderApp = (route = '/') => {
  window.history.pushState({}, '', route);

  return render(
    <AppProviders>
      <App />
    </AppProviders>,
  );
};

const openVisitLogDetails = async (title: string) => {
  const card = await screen.findByRole('article', { name: title });

  fireEvent.click(
    within(card).getByRole('button', { name: `Review note for ${title}` }),
  );
};

describe('App', () => {
  beforeEach(() => {
    resetVisitLogsMock();
  });

  it('renders the visit logs workspace page', async () => {
    renderApp();

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Visit logs workspace',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: 'Visit logs workspace' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Search visit logs')).toBeInTheDocument();
    expect(screen.getByLabelText('Page size')).toHaveValue('2');
    expect(
      screen.getByRole('button', { name: 'Create visit log' }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: '삼성동 한강뷰 아파트 재방문',
      }),
    ).toBeInTheDocument();
  });

  it('switches the app shell and visit logs copy to Korean', async () => {
    renderApp();

    expect(document.documentElement).toHaveAttribute('lang', 'en');

    fireEvent.click(screen.getByRole('button', { name: 'KO' }));

    expect(
      await screen.findByRole('heading', { name: '임장 기록 워크스페이스' }),
    ).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('lang', 'ko');
    const koreanLanguageGroup = screen.getByRole('group', { name: '언어' });
    expect(
      within(koreanLanguageGroup).getByRole('button', {
        name: 'KO',
        pressed: true,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: '임장 기록 워크스페이스' }),
    ).toBeInTheDocument();
    const primaryNavigation = screen.getByRole('navigation', {
      name: '주 메뉴',
    });
    expect(
      within(primaryNavigation).getByRole('link', { name: '임장 기록' }),
    ).toHaveAttribute('aria-current', 'page');
    expect(
      screen.getByRole('button', { name: '임장 기록 생성' }),
    ).toBeInTheDocument();
    expect(
      (await screen.findAllByRole('button', { name: /기록 검토/ })).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText('2026년 3월 27일', { selector: 'time' }),
    ).toHaveAttribute('datetime', '2026-03-27T10:30:00.000Z');

    fireEvent.click(screen.getByRole('button', { name: '임장 기록 생성' }));

    expect(
      await screen.findByRole('heading', { name: '새 임장 기록 만들기' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('제목')).toBeInTheDocument();
    expect(screen.getByLabelText('지역')).toBeInTheDocument();
    expect(screen.getByLabelText('가격')).toBeInTheDocument();
    expect(screen.getByLabelText('요약')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '초안 생성' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '취소' }));

    fireEvent.click(screen.getByRole('button', { name: 'EN' }));

    expect(
      await screen.findByRole('heading', { name: 'Visit logs workspace' }),
    ).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('lang', 'en');
    expect(
      screen.getByRole('button', { name: 'EN', pressed: true }),
    ).toBeInTheDocument();
  });

  it('hydrates visit log filters from the query string', async () => {
    renderApp(
      '/visit-logs?query=%EA%B0%95%EB%82%A8&sort=district&pinned=true&page=2',
    );

    expect(
      await screen.findByRole('heading', { name: 'Visit logs workspace' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Search visit logs')).toHaveValue('강남');
    expect(screen.getByLabelText('Sort by')).toHaveValue('district');
    fireEvent.click(screen.getByRole('button', { name: 'Advanced filters' }));
    expect(
      await screen.findByRole('switch', {
        name: 'Pinned only',
      }),
    ).toBeChecked();
    expect(screen.getByText('Active filters')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Clear Search: 강남 filter' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Clear Sort: District filter' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Clear Pinned only filter' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Clear Page: 2 filter' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
  });

  it('switches active filter remove labels to Korean', async () => {
    renderApp(
      '/visit-logs?query=%EA%B0%95%EB%82%A8&sort=district&pinned=true&page=2',
    );

    fireEvent.click(screen.getByRole('button', { name: 'KO' }));

    expect(
      await screen.findByRole('button', { name: '검색: 강남 적용 해제' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '정렬: 지역순 적용 해제' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '고정된 기록만 보기 적용 해제' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '페이지: 2 적용 해제' }),
    ).toBeInTheDocument();
  });

  it('restores the sort chip and page through browser history', async () => {
    renderApp('/visit-logs?sort=district&page=2');

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    const sortChip = { name: 'Clear Sort: District filter' };
    fireEvent.click(screen.getByRole('button', sortChip));

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Sort by')).toHaveValue('latest');
    expect(window.location.search).toBe('');

    window.history.back();

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    expect(screen.getByRole('button', sortChip)).toBeInTheDocument();
    expect(screen.getByLabelText('Sort by')).toHaveValue('district');
    expect(window.location.search).toBe('?sort=district&page=2');

    window.history.forward();

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();
    expect(screen.queryByRole('button', sortChip)).toBeNull();
    expect(screen.getByLabelText('Sort by')).toHaveValue('latest');
    expect(window.location.search).toBe('');
  });

  it('restores visit log filters through history after a reset', async () => {
    const search = new URLSearchParams({
      query: '강남',
      sort: 'district',
      pinned: 'true',
      pageSize: '5',
    });
    renderApp(`/visit-logs?${search}`);

    expect(
      await screen.findByRole('button', { name: 'Reset filters' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));

    expect(screen.getByLabelText('Search visit logs')).toHaveValue('');
    expect(screen.getByLabelText('Sort by')).toHaveValue('latest');
    expect(screen.getByLabelText('Page size')).toHaveValue('2');
    expect(window.location.search).toBe('');

    window.history.back();

    await waitFor(() => {
      expect(screen.getByLabelText('Search visit logs')).toHaveValue('강남');
      expect(screen.getByLabelText('Sort by')).toHaveValue('district');
      expect(screen.getByLabelText('Page size')).toHaveValue('5');
      expect(
        screen.getByRole('button', { name: 'Pinned', pressed: true }),
      ).toBeInTheDocument();
      expect(window.location.search).toBe(`?${search}`);
    });

    window.history.forward();

    await waitFor(() => {
      expect(screen.getByLabelText('Search visit logs')).toHaveValue('');
      expect(
        screen.getByRole('button', { name: 'All', pressed: true }),
      ).toBeInTheDocument();
      expect(screen.getByLabelText('Page size')).toHaveValue('2');
      expect(window.location.search).toBe('');
    });
  });

  it('restores the previous page after reselecting All', async () => {
    renderApp('/visit-logs?page=2');

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();

    const activeAll = { name: 'All', pressed: true };
    fireEvent.click(screen.getByRole('button', activeAll));

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();
    expect(window.location.search).toBe('');

    fireEvent.click(screen.getByRole('button', activeAll));
    window.history.back();

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    expect(window.location.search).toBe('?page=2');

    window.history.forward();

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();
    expect(window.location.search).toBe('');
  });

  it('restores filters through history after selecting All twice', async () => {
    const searchParams = new URLSearchParams({
      query: '성수',
      pinned: 'true',
      sort: 'district',
      pageSize: '5',
    });
    renderApp(`/visit-logs?${searchParams}`);

    expect(
      await screen.findByRole('region', {
        name: 'Nothing matched your filters',
      }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));

    const updatedParams = new URLSearchParams(window.location.search);
    expect(updatedParams.has('pinned')).toBe(false);
    expect(updatedParams.has('sort')).toBe(false);
    expect(updatedParams.get('query')).toBe('성수');
    expect(updatedParams.get('pageSize')).toBe('5');
    expect(
      screen.getByRole('button', { name: 'All', pressed: true }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('article', { name: '성수 복합용도 오피스 층' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    window.history.back();

    expect(
      await screen.findByRole('region', {
        name: 'Nothing matched your filters',
      }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Sort by')).toHaveValue('district');
    expect(window.location.search).toBe(`?${searchParams}`);

    window.history.forward();

    expect(
      await screen.findByRole('article', { name: '성수 복합용도 오피스 층' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'All', pressed: true }),
    ).toBeInTheDocument();
    expect(window.location.search).toBe(`?${updatedParams}`);
  });

  it('restores results from the filtered empty state', async () => {
    renderApp('/visit-logs?query=no-matching-visit-log');

    const empty = await screen.findByRole('region', {
      name: 'Nothing matched your filters',
    });
    fireEvent.click(
      within(empty).getByRole('button', { name: 'Reset filters' }),
    );

    expect(
      await screen.findByRole('region', { name: 'Visit log results' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Search visit logs')).toHaveValue('');
    expect(window.location.search).toBe('');
  });

  it('renders the showcase page on the showcase route', async () => {
    renderApp('/showcase');

    expect(
      await screen.findByRole('heading', {
        name: 'Shared UI Showcase',
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Text and field primitives',
        level: 2,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: 'Shared UI Showcase' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Showcase' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      screen.getByRole('status', { name: 'Background sync in progress' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Showcase preview mode').closest('[role="status"]'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Changes published').closest('[role="status"]'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Validation error').closest('[role="alert"]'),
    ).toBeInTheDocument();
    const notificationsSwitch = screen.getByRole('switch', {
      name: 'Release notifications',
    });

    expect(notificationsSwitch).toHaveAccessibleDescription(
      'Toggle digest emails for new shared-ui updates.',
    );
    expect(notificationsSwitch).toBeChecked();
    fireEvent.click(screen.getByText('Release notifications'));
    expect(
      screen.getByRole('switch', { name: 'Release notifications' }),
    ).not.toBeChecked();
  });

  it('updates the tab title when navigating and changing language', async () => {
    renderApp('/visit-logs');

    await screen.findByRole('heading', { name: 'Visit logs workspace' });
    expect(document.title).toBe('Visit Logs | fe-estate-log');

    fireEvent.click(screen.getByRole('link', { name: 'Showcase' }));

    await screen.findByRole('heading', { name: 'Shared UI Showcase' });
    expect(document.title).toBe('Showcase | fe-estate-log');

    fireEvent.click(screen.getByRole('button', { name: 'KO' }));

    await screen.findByRole('heading', { name: '공용 UI 쇼케이스' });
    expect(document.title).toBe('쇼케이스 | fe-estate-log');
  });

  it('switches the showcase page copy to Korean', async () => {
    renderApp('/showcase');

    fireEvent.click(screen.getByRole('button', { name: 'KO' }));

    expect(
      await screen.findByRole('heading', { name: '공용 UI 쇼케이스' }),
    ).toBeInTheDocument();
    expect(screen.getByText('쇼케이스 미리보기 모드')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '성공 토스트 보기' }),
    ).toBeInTheDocument();
    expect(screen.getByText('이메일')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: '아파트' })).toBeInTheDocument();
    expect(
      screen.getByRole('status', { name: '백그라운드 동기화 진행 중' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('switch', { name: '릴리스 알림' }),
    ).toHaveAccessibleDescription(
      '새 shared-ui 업데이트에 대한 요약 이메일을 토글합니다.',
    );
  });

  it('renders the not found page on an unknown route', async () => {
    renderApp('/missing-route');

    expect(
      await screen.findByRole('heading', { name: 'Page not found', level: 1 }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Page not found | fe-estate-log');
    const main = screen.getByRole('main', { name: 'Page not found' });
    expect(main).toHaveFocus();
    expect(main).toHaveAccessibleDescription(
      'The route you requested is not available in the current web workspace. Use the primary navigation or go back to the visit logs page.',
    );
    expect(main).toHaveAttribute('tabindex', '-1');
    expect(
      screen.getByRole('link', { name: 'Go to visit logs' }),
    ).toHaveAttribute('href', '/visit-logs');
    expect(screen.getByRole('link', { name: 'Open showcase' })).toHaveAttribute(
      'href',
      '/showcase',
    );
    const recovery = screen.getByRole('navigation', { name: 'Error recovery' });
    for (const name of ['Go to visit logs', 'Open showcase']) {
      expect(within(recovery).getByRole('link', { name })).toHaveClass(
        'focus-visible:outline',
        'focus-visible:outline-focus',
        'motion-reduce:transition-none',
      );
    }

    const koreanButton = screen.getByRole('button', { name: 'KO' });
    koreanButton.focus();
    fireEvent.click(koreanButton);
    const koreanRecovery = await screen.findByRole('navigation', {
      name: '오류 복구',
    });
    expect(koreanButton).toHaveFocus();
    expect(main).toHaveAccessibleDescription(
      '요청한 경로는 현재 웹 워크스페이스에 없습니다. 상단 네비게이션을 사용하거나 임장 기록 페이지로 돌아가세요.',
    );
    expect(
      within(koreanRecovery).getByRole('link', { name: '임장 기록으로 이동' }),
    ).toHaveAttribute('href', '/visit-logs');
  });

  it('opens the create dialog and shows a toast after creating a draft', async () => {
    renderApp();

    fireEvent.click(
      await screen.findByRole('button', { name: 'Create visit log' }),
    );

    expect(
      screen.getByRole('heading', { name: 'Create a new visit log' }),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Title'), {
      target: { value: 'Jamsil riverside draft' },
    });
    fireEvent.change(screen.getByLabelText('District'), {
      target: { value: 'Songpa-gu' },
    });
    fireEvent.change(screen.getByLabelText('Price'), {
      target: { value: 'KRW 1.35B' },
    });
    fireEvent.change(screen.getByLabelText('Summary'), {
      target: {
        value: 'Need to validate parking flow and evening commuter traffic.',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create draft' }));

    expect(await screen.findByText('Visit log created')).toBeInTheDocument();
    expect(
      screen.getByText(
        'The new draft has been added through the feature mutation flow.',
      ),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(
        Array.from(document.querySelectorAll('[aria-live="polite"]')).some(
          (element) => element.textContent?.includes('Visit log created'),
        ),
      ).toBe(true);
    });
    expect(
      await screen.findByText('Jamsil riverside draft'),
    ).toBeInTheDocument();
  });

  it('filters the list by pinned visit logs only', async () => {
    renderApp();

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();

    fireEvent.click(
      await screen.findByRole('button', { name: 'Advanced filters' }),
    );

    const toggle = screen.getByRole('switch', {
      name: 'Pinned only',
    });

    fireEvent.click(toggle);

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();
    expect(screen.queryByText('성수 복합용도 오피스 층')).toBeNull();

    fireEvent.click(toggle);

    expect(
      await screen.findByText('성수 복합용도 오피스 층'),
    ).toBeInTheDocument();
    expect(window.location.search).toBe('');

    window.history.back();

    await waitFor(() => {
      expect(window.location.search).toBe('?pinned=true');
      expect(screen.queryByText('성수 복합용도 오피스 층')).toBeNull();
    });
  });

  it('updates an existing visit log from the detail dialog', async () => {
    renderApp();

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();

    await openVisitLogDetails('삼성동 한강뷰 아파트 재방문');

    expect(
      await screen.findByRole('heading', {
        name: '삼성동 한강뷰 아파트 재방문',
      }),
    ).toBeInTheDocument();
    fireEvent.click(await screen.findByRole('button', { name: 'Edit' }));

    expect(
      await screen.findByRole('heading', { name: 'Edit visit log' }),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Title'), {
      target: { value: '삼성동 한강뷰 아파트 수정 메모' },
    });
    fireEvent.change(screen.getByLabelText('District'), {
      target: { value: '송파구' },
    });
    fireEvent.change(screen.getByLabelText('Price'), {
      target: { value: 'KRW 1.40B' },
    });
    fireEvent.change(screen.getByLabelText('Summary'), {
      target: { value: '업데이트된 현장 메모입니다.' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Save changes' }));

    expect(await screen.findByText('Visit log updated')).toBeInTheDocument();
    await waitFor(() => {
      expect(document.title).toBe(
        '삼성동 한강뷰 아파트 수정 메모 | fe-estate-log',
      );
    });
    expect(
      screen.getByText(
        '"삼성동 한강뷰 아파트 수정 메모" was updated and synced to the detail view.',
      ),
    ).toBeInTheDocument();
    expect(
      await screen.findByText('삼성동 한강뷰 아파트 수정 메모'),
    ).toBeInTheDocument();
  });

  it('deletes an existing visit log from the detail dialog', async () => {
    renderApp();

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();

    await openVisitLogDetails('삼성동 한강뷰 아파트 재방문');

    expect(
      await screen.findByRole('heading', {
        name: '삼성동 한강뷰 아파트 재방문',
      }),
    ).toBeInTheDocument();
    fireEvent.click(await screen.findByRole('button', { name: 'Delete' }));

    expect(
      await screen.findByRole('heading', { name: 'Delete visit log' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(await screen.findByText('Visit log deleted')).toBeInTheDocument();
    expect(
      screen.getByText(
        '"삼성동 한강뷰 아파트 재방문" was removed from the current visit log workspace.',
      ),
    ).toBeInTheDocument();
  });

  it('renders a visit log detail page from a direct route', async () => {
    renderApp('/visit-logs/visit-log-3');

    expect(
      await screen.findByRole('heading', {
        name: '연남동 부티크 상가 코너',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: '연남동 부티크 상가 코너' }),
    ).toBeInTheDocument();
    expect(document.title).toBe('연남동 부티크 상가 코너 | fe-estate-log');
    expect(
      screen.getByRole('button', { name: 'Back to visit logs' }),
    ).toBeInTheDocument();

    const visitDate = screen.getByText(/Mar \d+, 2026/, { selector: 'time' });
    const timestamp = visitDate.getAttribute('datetime');

    fireEvent.click(screen.getByRole('button', { name: 'KO' }));

    expect(
      await screen.findByText(/2026년 3월 \d+일/, { selector: 'time' }),
    ).toHaveAttribute('datetime', timestamp);
    expect(document.title).toBe('연남동 부티크 상가 코너 | fe-estate-log');
  });

  it.each(['page=2.5', 'page=1', 'page=1&page=2'])(
    'normalizes first-page URL params while preserving other filters: %s',
    async (pageParams) => {
      renderApp(`/visit-logs?${pageParams}&sort=oldest`);

      const pagination = await screen.findByRole('navigation', {
        name: 'Visit log pagination',
      });
      expect(within(pagination).getByText('Page 1 of 2')).toBeInTheDocument();
      expect(screen.getByLabelText('Sort by')).toHaveValue('oldest');
      expect(window.location.search).toBe('?sort=oldest');
    },
  );

  it('keeps the last available page in the URL when the requested page exceeds the range', async () => {
    renderApp('/visit-logs?page=99&sort=oldest');

    await waitFor(() => {
      const params = new URLSearchParams(window.location.search);
      expect(params.getAll('page')).toEqual(['2']);
      expect(params.get('sort')).toBe('oldest');
      const pagination = screen.getByRole('navigation', {
        name: 'Visit log pagination',
      });
      expect(within(pagination).getByText('Page 2 of 2')).toBeInTheDocument();
    });
  });

  it('moves between visit log pages through the pagination controls', async () => {
    renderApp('/visit-logs');

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(
      await screen.findByText('연남동 부티크 상가 코너'),
    ).toBeInTheDocument();
    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();

    window.history.back();

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();
    expect(window.location.search).toBe('');

    window.history.forward();

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    expect(window.location.search).toBe('?page=2');
  });

  it('restores the pinned filter and page through browser history', async () => {
    renderApp('/visit-logs?page=2');

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();

    const pinned = screen.getByRole('button', { name: 'Pinned' });
    fireEvent.click(pinned);

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();
    expect(pinned).toHaveAttribute('aria-pressed', 'true');
    expect(window.location.search).toBe('?pinned=true');

    fireEvent.click(pinned);
    window.history.back();

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pinned' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(window.location.search).toBe('?page=2');

    window.history.forward();

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pinned' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(window.location.search).toBe('?pinned=true');
  });

  it('restores the previous page after reselecting the active sort', async () => {
    renderApp('/visit-logs?page=2');

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Sort by'), {
      target: { value: 'oldest' },
    });

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Sort by')).toHaveValue('oldest');
    expect(window.location.search).toBe('?sort=oldest');

    fireEvent.click(
      screen.getByRole('button', { name: 'Oldest', pressed: true }),
    );

    window.history.back();

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Sort by')).toHaveValue('latest');
    expect(window.location.search).toBe('?page=2');

    window.history.forward();

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Sort by')).toHaveValue('oldest');
    expect(window.location.search).toBe('?sort=oldest');
  });

  it('resets the page on size change and restores both through browser history', async () => {
    renderApp('/visit-logs?page=2');

    expect(
      await screen.findByText('연남동 부티크 상가 코너'),
    ).toBeInTheDocument();
    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Page size'), {
      target: { value: '5' },
    });

    expect(
      await screen.findByText('삼성동 한강뷰 아파트 재방문'),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Page size')).toHaveValue('5');
    expect(screen.queryByText('Page 2 of 2')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
    expect(screen.getByText('성수 복합용도 오피스 층')).toBeInTheDocument();
    expect(window.location.search).toBe('?pageSize=5');

    window.history.back();

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Page size')).toHaveValue('2');
    expect(window.location.search).toBe('?page=2');

    window.history.forward();

    await waitFor(() => {
      expect(screen.getByLabelText('Page size')).toHaveValue('5');
      expect(screen.getByText('성수 복합용도 오피스 층')).toBeInTheDocument();
      expect(window.location.search).toBe('?pageSize=5');
    });
  });

  it('keeps search params when returning from a detail route', async () => {
    renderApp('/visit-logs/visit-log-1?query=%EA%B0%95%EB%82%A8');

    fireEvent.click(
      await screen.findByRole('button', { name: 'Back to visit logs' }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Visit logs workspace' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Search visit logs')).toHaveValue('강남');
  });

  it('renders the visit log empty state for an unknown detail route', async () => {
    renderApp('/visit-logs/missing-log');

    expect(await screen.findByText('Visit log not found')).toBeInTheDocument();
    expect(
      screen.getByRole('main', { name: 'Visit log not found' }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Visit log not found | fe-estate-log');
  });
});
