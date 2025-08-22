
import React, { useState } from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  type?: "text" | "password";
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  clearable?: boolean;
  passwordToggle?: boolean;
}

const sizeClasses = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};

const variantClasses = {
  filled: "bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-blue-500",
  outlined: "border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500",
  ghost: "bg-transparent border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-0",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  loading,
  type = "text",
  variant = "outlined",
  size = "md",
  clearable = false,
  passwordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col w-[95vw]">
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={passwordToggle && type === "password" && !showPassword ? "password" : "text"}
          disabled={disabled}
          className={`w-full rounded-md transition ${sizeClasses[size]} ${variantClasses[variant]} 
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            ${invalid ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
        />
        {/* Loading Spinner */}
        {loading && (
          <div className="absolute right-2 animate-spin border-2 border-gray-400 border-t-transparent rounded-full w-4 h-4" />
        )}
        {/* Clear Button */}
        {clearable && value && !disabled && (
          <button
            type="button"
            className="absolute right-2 text-gray-500 dark:text-gray-300 hover:text-gray-700"
            onClick={(e) => {
              e.preventDefault();
              onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>);
            }}
          >
            ✕
          </button>
        )}
        {/* Password Toggle */}
        {passwordToggle && type === "password" && !loading && (
          <button
            type="button"
            className="absolute right-2 text-gray-500 dark:text-gray-300 hover:text-gray-700"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        )}
      </div>
      {helperText && !invalid && (
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="mt-1 text-xs text-red-600">{errorMessage}</p>
      )}
    </div>
  );
};
