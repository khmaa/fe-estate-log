import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

const RouteTitle = ({
  children,
  titleKey,
}: {
  children: ReactNode;
  titleKey: string;
}) => {
  const { t } = useTranslation();
  const title = t(titleKey);

  useEffect(() => {
    document.title = `${title} | fe-estate-log`;
  }, [title]);

  return children;
};

export { RouteTitle };
