import { useEffect, useRef, type ReactNode } from 'react';

type ErrorPageMainProps = {
  children: ReactNode;
  className: string;
  labelledBy: string;
};

const ErrorPageMain = ({
  children,
  className,
  labelledBy,
}: ErrorPageMainProps) => {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.focus();
  }, []);

  return (
    <main
      ref={mainRef}
      aria-labelledby={labelledBy}
      className={className}
      tabIndex={-1}
    >
      {children}
    </main>
  );
};

export { ErrorPageMain };
