'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const BrutalistInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        <label
          htmlFor={inputId}
          className="block text-sm font-bold uppercase text-neo-black mb-2 tracking-wide"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full border-4 border-neo-black bg-neo-white px-4 py-3 font-space font-medium text-neo-black outline-none transition-all',
            'focus:shadow-brutalist-sm focus:-translate-x-0.5 focus:-translate-y-0.5',
            'placeholder:text-gray-400',
            error && 'border-red-500',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-2 text-sm font-bold text-red-500 uppercase">{error}</p>
        )}
      </div>
    );
  }
);

BrutalistInput.displayName = 'BrutalistInput';

export default BrutalistInput;
