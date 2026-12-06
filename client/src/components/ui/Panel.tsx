import type { ReactNode } from 'react';

interface PanelProps {
  title?: string;
  subtitle?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Panel({
  title,
  subtitle,
  headerRight,
  children,
  className = '',
}: PanelProps) {
  return (
    <section className={`ss-panel ${className}`.trim()}>
      {(title || headerRight) && (
        <header className="ss-panel__header">
          <div>
            {title && <h2 className="ss-panel__title">{title}</h2>}
            {subtitle && <p className="ss-panel__subtitle">{subtitle}</p>}
          </div>
          {headerRight && <div className="ss-panel__actions">{headerRight}</div>}
        </header>
      )}
      <div className="ss-panel__body">{children}</div>
    </section>
  );
}
