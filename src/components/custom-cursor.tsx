'use client';

import { motion, useMotionValue, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { useHoverCapable } from '@/lib/use-hover-capable';

const INTERACTIVE = 'a[href], button, summary, label, select, [role="button"]';
const TEXT_FIELD = 'input, textarea, [contenteditable="true"]';

/**
 * A custom arrow pointer. Mounts only for mouse / trackpad users, so touch
 * devices keep their default behaviour.
 */
export function CustomCursor() {
  const canHover = useHoverCapable();
  return canHover ? <Cursor /> : null;
}

function Cursor() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const hide = () => {
      root.classList.remove('custom-cursor');
      setVisible(false);
      setPressed(false);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return hide();

      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target instanceof Element ? event.target : null;
      const overTextField = Boolean(target?.closest(TEXT_FIELD));
      // The native cursor is only hidden while ours is on screen to replace it.
      root.classList.add('custom-cursor');
      setVisible(!overTextField);
      setInteractive(Boolean(target?.closest(INTERACTIVE)));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('blur', hide);
    root.addEventListener('pointerleave', hide);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', hide);
      root.removeEventListener('pointerleave', hide);
      root.classList.remove('custom-cursor');
    };
  }, [x, y]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden mix-blend-difference print:hidden"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        {/* The path starts at 0,0 so the tip sits exactly on the pointer. */}
        <motion.svg
          width="20"
          height="22"
          viewBox="0 0 20 22"
          className="block overflow-visible fill-neutral-900 dark:fill-white"
          style={{ originX: 0, originY: 0 }}
          animate={{ rotate: interactive ? -18 : 0, scale: pressed ? 0.85 : 1 }}
          transition={{ duration: reduce ? 0 : 0.18 }}
        >
          <path d="M0 0 L18 11 L9.5 12.5 L5 21 Z" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
