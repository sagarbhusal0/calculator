'use client';

import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';

interface DisplayProps {
  expression: string;
  value: string;
  error?: string;
}

export default function Display({ expression, value, error }: DisplayProps) {
  return (
    <div className="bg-gradient-to-b from-zinc-900 to-zinc-800 rounded-xl p-4 sm:p-4 mb-4 border border-zinc-700 shadow-inner">
      {/* Expression history */}
      <div className="h-6 overflow-hidden mb-1">
        <AnimatePresence mode="wait">
          {expression && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="text-right text-xs text-gray-400 font-mono truncate"
            >
              {expression}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main display */}
      <div className="h-14 flex items-center justify-end overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={value}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.15 }}
            className={`
              text-right text-3xl sm:text-3xl font-bold font-mono truncate w-full
              ${error 
                ? 'text-red-400 text-xl' 
                : 'text-white'
              }
            `}
          >
            {error || value || '0'}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
