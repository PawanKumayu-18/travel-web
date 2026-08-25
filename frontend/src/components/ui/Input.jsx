import React from "react";

const Input = React.forwardRef(
  (
    {
      label,
      error,
      id,
      className = "",
      ...props
    },
    ref
  ) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-ink-light"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={id}
          className={`w-full rounded-lg border px-4 py-2.5 font-body text-ink outline-none transition-colors focus:border-coral ${
            error
              ? "border-red-400"
              : "border-sand-dark"
          } ${className}`}
          {...props}
        />

        {error && (
          <span className="text-xs text-red-500">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;