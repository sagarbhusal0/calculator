'use client';

import { motion } from 'framer-motion';
import React from 'react';

export type ButtonVariant = 'number' | 'operator' | 'function' | 'equals' | 'clear' | 'special';

interface ButtonProps {
  value: string;
  onClick: (value: string) => void;
  variant?: ButtonVariant;
  className?: string;
  ariaLabel?: string;
  colspan?: number;
}

const variantStyles: Record<ButtonVariant, string> = {
  number: 'bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700 text-black dark:text-white border border-gray-200 dark:border-zinc-700',
  operator: 'bg-blue-500 hover:bg-blue-600 text-white border border-blue-600 dark:border-blue-400',
  function: 'bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-zinc-600',
  equals: 'bg-blue-600 hover:bg-blue-700 text-white border border-blue-700 dark:border-blue-500 font-semibold',
  clear: 'bg-red-500 hover:bg-red-600 text-white border border-red-600 dark:border-red-400',
  special: 'bg-purple-500 hover:bg-purple-600 text-white border border-purple-600 dark:border-purple-400',
};

export default function Button({
  value,
  onClick,
  variant = 'number',
  className = '',
  ariaLabel,
  colspan = 1,
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      onClick={() => onClick(value)}
      aria-label={ariaLabel || value}
      className={`
        ${variantStyles[variant]}
        ${colspan === 2 ? 'col-span-2' : ''}
        ${className}
        rounded-lg
        text-sm
        sm:text-base
        font-medium
        shadow-sm
        active:shadow-inner
        transition-colors
        duration-150
        min-h-[48px]
        sm:min-h-[52px]
        flex
        items-center
        justify-center
        select-none
        touch-manipulation
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
        focus:ring-offset-1
        focus:ring-offset-black
      `}
    >
      {value}
    </motion.button>
  );
}
