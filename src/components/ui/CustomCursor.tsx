import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const updateCursorType = () => {
      const target = document.elementFromPoint(position.x, position.y);
      if (target?.closest('a, button, [role="button"], input, select, textarea, .cursor-pointer')) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    window.addEventListener('mousemove', (e) => {
      updatePosition(e);
      updateCursorType();
    });

    window.addEventListener('mouseleave', () => setIsVisible(false));
    window.addEventListener('mouseenter', () => setIsVisible(true));

    return () => {
      window.removeEventListener('mousemove', updatePosition);
    };
  }, [position.x, position.y, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-[100] mix-blend-difference bg-white flex items-center justify-center overflow-hidden hidden md:flex"
      animate={{
        x: position.x - 12,
        y: position.y - 12,
        scale: isPointer ? 2.5 : 1,
      }}
      transition={{ type: 'spring', stiffness: 700, damping: 35, mass: 0.5 }}
    >
      <motion.span 
        className="text-[4px] text-black font-bold uppercase tracking-widest absolute"
        animate={{ opacity: isPointer ? 1 : 0 }}
      >
        Click
      </motion.span>
    </motion.div>
  );
}
