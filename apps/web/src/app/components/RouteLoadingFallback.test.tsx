import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '../AppProviders';
import { i18n } from '../i18n';
import { RouteLoadingFallback } from './RouteLoadingFallback';

describe('RouteLoadingFallback', () => {
  it.each([
    ['en', 'Loading route content'],
    ['ko', '라우트 콘텐츠를 불러오는 중'],
  ])(
    'exposes the loading message as a status in %s',
    async (language, label) => {
      await i18n.changeLanguage(language);

      render(
        <AppProviders>
          <RouteLoadingFallback />
        </AppProviders>,
      );

      const main = screen.getByRole('main', { name: label });
      expect(within(main).getByRole('status')).toHaveTextContent(label);
    },
  );
});
