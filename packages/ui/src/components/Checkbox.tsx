import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  readonly label?: string;
  readonly description?: string;
  readonly errorText?: string;
  readonly indeterminate?: boolean;
  readonly wrapperClassName?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      id,
      label,
      description,
      errorText,
      indeterminate = false,
      disabled = false,
      className,
      wrapperClassName,
      'aria-describedby': ariaDescribedBy,
      ...rest
    },
    forwardedRef,
  ) {
    const generatedId = useId();
    const checkboxId = id ?? generatedId;
    const descriptionId = `${checkboxId}-description`;
    const errorId = `${checkboxId}-error`;
    const innerRef = useRef<HTMLInputElement | null>(null);
    const hasError = Boolean(errorText);

    useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const setRefs = (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const describedBy = [
      ariaDescribedBy,
      description ? descriptionId : undefined,
      hasError ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={cn('st-checkbox-field', wrapperClassName)}>
        <label
          htmlFor={checkboxId}
          className={cn(
            'st-checkbox-label',
            disabled && 'st-checkbox-label--disabled',
          )}
        >
          <span className="st-checkbox-control">
            <input
              {...rest}
              ref={setRefs}
              id={checkboxId}
              type="checkbox"
              disabled={disabled}
              aria-invalid={hasError || undefined}
              aria-describedby={describedBy || undefined}
              className={cn('st-checkbox__native', className)}
            />
            <span
              className={cn(
                'st-checkbox__box',
                hasError && 'st-checkbox__box--error',
              )}
              aria-hidden="true"
            >
              {indeterminate ? (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2.5 6h7"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2.5 6.2L4.9 8.6L9.5 3.6"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          </span>

          {label || description ? (
            <span className="st-checkbox__text">
              {label ? <span className="st-checkbox__title">{label}</span> : null}
              {description ? (
                <span id={descriptionId} className="st-checkbox__description">
                  {description}
                </span>
              ) : null}
            </span>
          ) : null}
        </label>

        {hasError ? (
          <span id={errorId} role="alert" className="st-field__error">
            {errorText}
          </span>
        ) : null}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
