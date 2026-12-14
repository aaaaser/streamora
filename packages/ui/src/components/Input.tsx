import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  readonly label?: string;
  readonly helperText?: string;
  readonly errorText?: string;
  readonly size?: InputSize;
  readonly fullWidth?: boolean;
  readonly startAdornment?: ReactNode;
  readonly endAdornment?: ReactNode;
  readonly wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    helperText,
    errorText,
    size = 'md',
    fullWidth = false,
    startAdornment,
    endAdornment,
    disabled = false,
    className,
    wrapperClassName,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(errorText);

  const describedBy = [
    ariaDescribedBy,
    hasError ? errorId : undefined,
    !hasError && helperText ? helperId : undefined,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cn('st-field', fullWidth && 'st-field--full', wrapperClassName)}>
      {label ? (
        <label htmlFor={inputId} className="st-field__label">
          {label}
        </label>
      ) : null}

      <div
        className={cn(
          'st-input-control',
          `st-input-control--${size}`,
          hasError && 'st-input-control--error',
          disabled && 'st-input-control--disabled',
        )}
      >
        {startAdornment ? (
          <span className="st-input__adornment">{startAdornment}</span>
        ) : null}

        <input
          {...rest}
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy || undefined}
          className={cn('st-input__native', className)}
        />

        {endAdornment ? (
          <span className="st-input__adornment">{endAdornment}</span>
        ) : null}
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
});

Input.displayName = 'Input';
