import {
  forwardRef,
  useId,
  useState,
  type ButtonHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn';

export type ToggleSize = 'sm' | 'md';

export interface ToggleProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role'> {
  readonly checked?: boolean;
  readonly defaultChecked?: boolean;
  readonly onCheckedChange?: (checked: boolean) => void;
  readonly label?: string;
  readonly description?: string;
  readonly size?: ToggleSize;
  readonly wrapperClassName?: string;
}

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  function Toggle(
    {
      id,
      checked,
      defaultChecked = false,
      onCheckedChange,
      label,
      description,
      size = 'md',
      disabled = false,
      className,
      wrapperClassName,
      onClick,
      ...rest
    },
    ref,
  ) {
    const generatedId = useId();
    const toggleId = id ?? generatedId;
    const labelId = `${toggleId}-label`;
    const descriptionId = `${toggleId}-description`;

    const isControlled = checked !== undefined;
    const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
    const isChecked = isControlled ? checked : uncontrolledChecked;

    const handleToggle = () => {
      if (disabled) {
        return;
      }
      const next = !isChecked;
      if (!isControlled) {
        setUncontrolledChecked(next);
      }
      onCheckedChange?.(next);
    };

    return (
      <div
        className={cn(
          'st-toggle-field',
          disabled && 'st-toggle-field--disabled',
          wrapperClassName,
        )}
      >
        <button
          {...rest}
          ref={ref}
          id={toggleId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-labelledby={label ? labelId : rest['aria-labelledby']}
          aria-describedby={description ? descriptionId : rest['aria-describedby']}
          disabled={disabled}
          onClick={(event) => {
            handleToggle();
            onClick?.(event);
          }}
          className={cn(
            'st-toggle',
            `st-toggle--${size}`,
            isChecked && 'st-toggle--checked',
            className,
          )}
        >
          <span className="st-toggle__thumb" aria-hidden="true" />
        </button>

        {label || description ? (
          <div className="st-toggle__content">
            {label ? (
              <label
                id={labelId}
                htmlFor={toggleId}
                className="st-toggle__label"
              >
                {label}
              </label>
            ) : null}
            {description ? (
              <span id={descriptionId} className="st-toggle__description">
                {description}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  },
);

Toggle.displayName = 'Toggle';
