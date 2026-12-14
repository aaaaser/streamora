import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import { cn } from '../utils/cn';
import { Icon } from './Icon';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  readonly options: readonly SelectOption[];
  readonly label?: string;
  readonly placeholder?: string;
  readonly helperText?: string;
  readonly errorText?: string;
  readonly size?: SelectSize;
  readonly fullWidth?: boolean;
  readonly wrapperClassName?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      id,
      options,
      label,
      placeholder,
      helperText,
      errorText,
      size = 'md',
      fullWidth = false,
      disabled = false,
      className,
      wrapperClassName,
      'aria-describedby': ariaDescribedBy,
      ...rest
    },
    ref,
  ) {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const helperId = `${selectId}-helper`;
    const errorId = `${selectId}-error`;
    const hasError = Boolean(errorText);

    const describedBy = [
      ariaDescribedBy,
      hasError ? errorId : undefined,
      !hasError && helperText ? helperId : undefined,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        className={cn(
          'st-field',
          fullWidth && 'st-field--full',
          wrapperClassName,
        )}
      >
        {label ? (
          <label htmlFor={selectId} className="st-field__label">
            {label}
          </label>
        ) : null}

        <div className="st-select-wrap">
          <select
            {...rest}
            ref={ref}
            id={selectId}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy || undefined}
            className={cn(
              'st-select__native',
              `st-select__native--${size}`,
              hasError && 'st-select__native--error',
              className,
            )}
          >
            {placeholder ? (
              <option value="" disabled>
                {placeholder}
              </option>
            ) : null}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>

          <Icon size="sm" tone="muted" className="st-select__chevron">
            <svg viewBox="0 0 16 16" fill="none">
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Icon>
        </div>

        {hasError ? (
          <span id={errorId} role="alert" className="st-field__error">
            {errorText}
          </span>
        ) : helperText ? (
          <span id={helperId} className="st-field__helper">
            {helperText}
          </span>
        ) : null}
      </div>
    );
  },
);

Select.displayName = 'Select';
