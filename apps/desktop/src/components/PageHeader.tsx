import type { ReactNode } from 'react';

export interface PageHeaderProps {
  readonly title: string;
  readonly description: string;
  readonly actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="desk-page-header">
      <div className="desk-page-header__copy">
        <h1 className="st-text-h1 desk-page-header__title">{title}</h1>
        <p className="st-text-body desk-page-header__description">
          {description}
        </p>
      </div>
      {actions ? <div className="desk-page-header__actions">{actions}</div> : null}
    </div>
  );
}
