import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { i18n } from '../i18n';
import { AppShell } from './AppShell';

vi.mock('../config/demoMode', () => ({
  isDemoModeEnabled: vi.fn(),
}));

const { isDemoModeEnabled } = vi.mocked(await import('../config/demoMode'));

const renderShell = () => {
  return render(
    <MemoryRouter initialEntries={['/visit-logs']}>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/visit-logs" element={<main>Visit logs route</main>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
};

describe('AppShell', () => {
  afterEach(() => {
    isDemoModeEnabled.mockReset();
  });

  it('exposes the active language in a named button group', () => {
    renderShell();

    const languageGroup = screen.getByRole('group', { name: 'Language' });
    expect(
      within(languageGroup).getByRole('button', { name: 'EN', pressed: true }),
    ).toBeInTheDocument();
    expect(
      within(languageGroup).getByRole('button', { name: 'KO', pressed: false }),
    ).toBeInTheDocument();
  });

  it('applies focus and reduced-motion styles to header controls', () => {
    renderShell();

    const header = within(screen.getByRole('banner'));
    const navigation = within(
      header.getByRole('navigation', { name: 'Primary' }),
    );
    const languages = within(header.getByRole('group', { name: 'Language' }));

    for (const control of [
      navigation.getByRole('link', { name: 'Visit Logs' }),
      navigation.getByRole('link', { name: 'Showcase' }),
      languages.getByRole('button', { name: 'EN' }),
      languages.getByRole('button', { name: 'KO' }),
    ]) {
      expect(control).toHaveClass(
        'transition-colors',
        'focus-visible:outline-focus',
        'focus-visible:outline-2',
        'motion-reduce:transition-none',
      );
    }
  });

  it('renders the demo mode indicator when demo mode is enabled', () => {
    isDemoModeEnabled.mockReturnValue(true);

    renderShell();

    expect(screen.getByText('Demo mode')).toBeInTheDocument();
    expect(screen.getByText('Mock data')).toBeInTheDocument();
  });

  it('omits the demo mode indicator when demo mode is disabled', () => {
    isDemoModeEnabled.mockReturnValue(false);

    renderShell();

    expect(screen.queryByText('Demo mode')).not.toBeInTheDocument();
    expect(screen.queryByText('Mock data')).not.toBeInTheDocument();
  });

  it('renders localized demo mode copy', async () => {
    await i18n.changeLanguage('ko');
    isDemoModeEnabled.mockReturnValue(true);

    renderShell();

    expect(screen.getByText('데모 모드')).toBeInTheDocument();
    expect(screen.getByText('Mock 데이터')).toBeInTheDocument();
  });
});
