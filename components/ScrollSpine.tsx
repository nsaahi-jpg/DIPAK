'use client';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ScrollSpine() {
  const { scrollYProgress } = useScroll();
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="fixed left-4 sm:left-8 top-0 bottom-0 w-[2px] bg-[rgba(200,169,110,0.15)] z-40">
      <motion.div
        className="w-full bg-brand-gold origin-top"
        style={{ height }}
      />
    </div>
  );
}
