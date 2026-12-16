import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Reusable scroll-triggered reveal wrapper using IntersectionObserver + CSS transitions.
 * Variants: 'fade-up' | 'fade-scale' | 'fade-left' | 'fade-right'
 */
export default function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
  as: Component = 'div'
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <Component
      ref={ref}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      className={`reveal-base reveal-${variant} ${isVisible ? 'reveal-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
