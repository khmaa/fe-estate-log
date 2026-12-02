import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

const RouteTitle = ({
  children,
  title: customTitle,
  titleKey,
}: {
  children: ReactNode;
  title?: string;
  titleKey: string;
}) => {
  const { t } = useTranslation();
  const title = customTitle ?? t(titleKey);

  useEffect(() => {
    document.title = `${title} | fe-estate-log`;
  }, [title]);

  return children;
};

export { RouteTitle };
