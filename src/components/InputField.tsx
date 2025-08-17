import React from 'react'
import { cn } from '../utils/classnames'

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'onChange'> {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  helperText?: string
  errorMessage?: string
  invalid?: boolean
  variant?: 'filled' | 'outlined' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  clearable?: boolean
  passwordToggle?: boolean
  id?: string
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(function InputField(
  {
    value,
    onChange,
    label,
    placeholder,
    helperText,
    errorMessage,
    disabled,
    invalid,
    variant = 'outlined',
    size = 'md',
    loading = false,
    clearable = false,
    passwordToggle = false,
    id,
    type = 'text',
    className,
    ...rest
  },
  ref
) {
  const [localType, setLocalType] = React.useState(type)
  const uid = React.useId()
  const inputId = id ?? `input-${uid}`
  const helpId = helperText || errorMessage ? `${inputId}-help` : undefined
  const showError = invalid || !!errorMessage

  React.useEffect(() => {
    setLocalType(type)
  }, [type])

  const sizeClasses = {
    sm: 'text-sm h-9 px-3 rounded-md',
    md: 'text-base h-10 px-3.5 rounded-lg',
    lg: 'text-lg h-12 px-4 rounded-xl',
  }[size]

  const variantClasses = {
    outlined: cn(
      'bg-white dark:bg-gray-900 border',
      showError ? 'border-red-500 focus-within:ring-red-500' : 'border-gray-300 dark:border-gray-700 focus-within:ring-blue-500'
    ),
    filled: cn(
      'bg-gray-50 dark:bg-gray-800 border',
      showError ? 'border-red-500 focus-within:ring-red-500' : 'border-transparent focus-within:ring-blue-500'
    ),
    ghost: cn(
      'bg-transparent border',
      showError ? 'border-red-500 focus-within:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus-within:ring-blue-500'
    ),
  }[variant]

  const inputBase =
    'w-full appearance-none outline-none bg-transparent placeholder:text-gray-400 dark:placeholder:text-gray-500 disabled:opacity-60 disabled:cursor-not-allowed'

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <div
        className={cn(
          'relative flex items-center focus-within:ring-2 transition-shadow',
          sizeClasses,
          variantClasses
        )}
      >
        <input
          id={inputId}
          ref={ref}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={localType}
          disabled={disabled}
          aria-invalid={showError || undefined}
          aria-describedby={helpId}
          className={inputBase}
          {...rest}
        />

        {loading && (
          <svg
            aria-hidden
            className="absolute right-3 animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
          </svg>
        )}

        {clearable && !!value && !loading && (
          <button
            type="button"
            aria-label="Clear input"
            className="absolute right-2 rounded-md px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700"
            onClick={(e) => {
              e.preventDefault()
              const target = { target: { value: '' } } as unknown as React.ChangeEvent<HTMLInputElement>
              onChange?.(target)
            }}
          >
            Clear
          </button>
        )}

        {passwordToggle && (type === 'password' || localType === 'password' || localType === 'text') && (
          <button
            type="button"
            aria-label={localType === 'password' ? 'Show password' : 'Hide password'}
            className="absolute right-2 rounded-md px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700"
            onClick={(e) => {
              e.preventDefault()
              setLocalType((t) => (t === 'password' ? 'text' : 'password'))
            }}
          >
            {localType === 'password' ? 'Show' : 'Hide'}
          </button>
        )}
      </div>

      {(helperText || errorMessage) && (
        <p id={helpId} className={cn('mt-1 text-xs', showError ? 'text-red-600' : 'text-gray-500 dark:text-gray-400')}>
          {showError ? errorMessage || helperText : helperText}
        </p>
      )}
    </div>
  )
})
