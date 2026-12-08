/**
 * Card Component
 * Reusable card container with interactive cursor spotlight & edge hover lighting (no CSS gradients)
 */

import { memo, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  hoverable = true,
  spotlight = true,
  onClick,
  as = 'div',
  ...props
}) => {
  const Component = motion[as];
  const cardRef = useRef(null);
  const [lightPos, setLightPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if (!hoverable || !spotlight || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setLightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!spotlight) return;
    setLightPos((prev) => ({ ...prev, active: false }));
  };

  const baseStyles =
    'relative surface-card rounded-2xl overflow-hidden [&>*:not([data-spotlight])]:relative [&>*:not([data-spotlight])]:z-10';
  const hoverStyles = hoverable ? 'hover-lighting-card cursor-pointer' : '';
  const clickableStyles = onClick ? 'cursor-pointer' : '';

  const motionProps = hoverable
    ? {
        whileHover: { y: -4 },
        transition: { duration: 0.2, ease: 'easeOut' },
      }
    : {};

  return (
    <Component
      ref={cardRef}
      className={`${baseStyles} ${hoverStyles} ${clickableStyles} ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...motionProps}
      {...props}
    >
      {/* Solid-color blurred ambient spotlight orb on hover (no CSS gradients) */}
      {hoverable && spotlight && (
        <div
          data-spotlight="true"
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-28 w-56 h-56 rounded-full bg-sunshine-400/20 blur-3xl transition-opacity duration-300 z-0"
          style={{
            opacity: lightPos.active ? 1 : 0,
            transform: `translate3d(${lightPos.x}px, ${lightPos.y}px, 0)`,
          }}
        />
      )}

      {children}
    </Component>
  );
};

export default memo(Card);
