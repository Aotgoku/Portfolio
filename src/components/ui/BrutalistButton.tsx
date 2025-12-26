'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import clsx from 'clsx';

type ButtonVariant = 'primary' | 'secondary' | 'yellow' | 'pink' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-neo-cyan text-neo-black',
  secondary: 'bg-neo-white text-neo-black',
  yellow: 'bg-neo-yellow text-neo-black',
  pink: 'bg-neo-pink text-neo-white',
  outline: 'bg-transparent text-neo-black',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const BrutalistButton = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        className={clsx(
          'border-4 border-neo-black font-bold uppercase tracking-wide transition-colors duration-200',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        style={{
          boxShadow: '8px 8px 0px 0px #000000',
        }}
        whileHover={{
          x: -2,
          y: -2,
          boxShadow: '4px 4px 0px 0px #000000',
        }}
        whileTap={{
          x: 2,
          y: 2,
          boxShadow: '2px 2px 0px 0px #000000',
        }}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

BrutalistButton.displayName = 'BrutalistButton';

export default BrutalistButton;
