import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly fullWidth?: boolean;
  readonly loading?: boolean;
  readonly loadingLabel?: string;
  readonly leftIcon?: ReactNode;
  readonly rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      loadingLabel,
      leftIcon,
      rightIcon,
      disabled,
      type = 'button',
      className,
      children,
      ...rest
    },
    ref,
  ) {
    const isDisabled = Boolean(disabled || loading);

    return (
      <button
        {...rest}
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          'st-button',
          `st-button--${variant}`,
          `st-button--${size}`,
          fullWidth && 'st-button--full',
          className,
        )}
      >
        {loading ? (
          <span
            className="st-button__spinner"
            role={loadingLabel ? 'status' : undefined}
            aria-label={loadingLabel}
            aria-hidden={loadingLabel ? undefined : true}
          />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </button>
    );
  },
);

Button.displayName = 'Button';
