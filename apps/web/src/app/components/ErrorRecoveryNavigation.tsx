import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const ErrorRecoveryNavigation = () => {
  const { t } = useTranslation();

  return (
    <nav aria-label={t('errorRecovery.label')} className="flex flex-wrap gap-3">
      <Link
        to="/visit-logs"
        className="inline-flex h-11 items-center justify-center rounded-ui bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft transition-colors duration-200 hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
      >
        {t('errorRecovery.visitLogs')}
      </Link>
      <Link
        to="/showcase"
        className="inline-flex h-11 items-center justify-center rounded-ui bg-secondary px-4 text-sm font-semibold text-secondary-foreground ring-1 ring-border transition-colors duration-200 hover:bg-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
      >
        {t('errorRecovery.showcase')}
      </Link>
    </nav>
  );
};

export { ErrorRecoveryNavigation };
