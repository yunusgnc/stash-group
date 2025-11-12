'use client';

import React from 'react';
import { motion } from 'framer-motion';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  delayMs?: number;
  threshold?: number;
  once?: boolean;
};

export default function Reveal({
  children,
  className = '',
  as = 'div',
  delayMs = 0,
  threshold = 0.15,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: threshold }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: delayMs / 1000 }}
    >
      {children}
    </motion.div>
  );
}


