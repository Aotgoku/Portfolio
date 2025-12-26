'use client';

import { forwardRef, TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const BrutalistTextarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const textareaId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        <label
          htmlFor={textareaId}
          className="block text-sm font-bold uppercase text-neo-black mb-2 tracking-wide"
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          className={clsx(
            'w-full border-4 border-neo-black bg-neo-white px-4 py-3 font-space font-medium text-neo-black outline-none transition-all resize-none',
            'focus:shadow-brutalist-sm focus:-translate-x-0.5 focus:-translate-y-0.5',
            'placeholder:text-gray-400',
            error && 'border-red-500',
            className
          )}
          rows={6}
          {...props}
        />
        {error && (
          <p className="mt-2 text-sm font-bold text-red-500 uppercase">{error}</p>
        )}
      </div>
    );
  }
);

BrutalistTextarea.displayName = 'BrutalistTextarea';

export default BrutalistTextarea;
