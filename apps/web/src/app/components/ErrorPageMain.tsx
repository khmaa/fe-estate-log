import { useEffect, useRef, type ReactNode } from 'react';

type ErrorPageMainProps = {
  children: ReactNode;
  className: string;
  describedBy: string;
  labelledBy: string;
};

const ErrorPageMain = ({
  children,
  className,
  describedBy,
  labelledBy,
}: ErrorPageMainProps) => {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.focus();
  }, []);

  return (
    <main
      ref={mainRef}
      aria-describedby={describedBy}
      aria-labelledby={labelledBy}
      className={className}
      tabIndex={-1}
    >
      {children}
    </main>
  );
};

export { ErrorPageMain };
