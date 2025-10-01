import React from 'react';

export type CheckboxProps = {
  checked?: boolean;
  disabled?: boolean;
  error?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
};

const baseClass =
  'w-[18px] h-[18px] rounded transition-colors duration-150 flex items-center justify-center cursor-pointer';

const getCheckboxClass = (checked: boolean, disabled: boolean, error: boolean) => {
  if (error && checked) {
    return `${baseClass} border-[1.5px] border-red bg-red text-white`;
  }
  if (error && !checked) {
    return `${baseClass} border-[1.5px] border-red bg-transparent`;
  }
  if (disabled && checked) {
    return `${baseClass} border-[1.5px] border-black-10 bg-transparent text-black-10 cursor-not-allowed`;
  }
  if (disabled && !checked) {
    return `${baseClass} border-[1.5px] border-black-20 bg-black-20 text-black-10 cursor-not-allowed`;
  }
  if (checked) {
    return `${baseClass} border-[1.5px] border-primary bg-primary text-white`;
  }
  return `${baseClass} border-[1.5px] border-black-20 bg-transparent`;
};

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  disabled = false,
  error = false,
  onChange,
  className = '',
}) => {
  return (
    <button
      type="button"
      aria-checked={checked ? 'true' : 'false'}
      aria-disabled={disabled ? 'true' : 'false'}
      disabled={disabled}
      className={`${getCheckboxClass(checked, disabled, error)} ${className}`}
      onClick={() => {
        if (!disabled && onChange) onChange(!checked);
      }}
      tabIndex={0}
      role="checkbox"
    >
      {checked && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M3 6.5L5.5 9L9 3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
};
