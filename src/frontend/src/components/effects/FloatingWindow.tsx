import React, { useRef, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { clamp, isCoarsePointer, mapRange } from './floatingWindowUtils';

interface FloatingWindowProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'subtle' | 'medium' | 'strong';
  disableHoverTilt?: boolean;
  disableFloat?: boolean;
}

export default function FloatingWindow({
  children,
  className = '',
  intensity = 'subtle',
  disableHoverTilt = false,
  disableFloat = false,
}: FloatingWindowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = isCoarsePointer();
  const rafRef = useRef<number | undefined>(undefined);

  // Intensity settings
  const intensityMap = {
    subtle: { maxTilt: 3, maxTranslate: 2 },
    medium: { maxTilt: 6, maxTranslate: 4 },
    strong: { maxTilt: 10, maxTranslate: 6 },
  };

  const settings = intensityMap[intensity];

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion || isTouch || disableHoverTilt) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafRef.current !== undefined) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const rect = container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        const tiltX = clamp(
          mapRange(mouseY, -rect.height / 2, rect.height / 2, settings.maxTilt, -settings.maxTilt),
          -settings.maxTilt,
          settings.maxTilt
        );
        const tiltY = clamp(
          mapRange(mouseX, -rect.width / 2, rect.width / 2, -settings.maxTilt, settings.maxTilt),
          -settings.maxTilt,
          settings.maxTilt
        );

        setTilt({ x: tiltX, y: tiltY });
      });
    };

    const handleMouseLeave = () => {
      if (rafRef.current !== undefined) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        setTilt({ x: 0, y: 0 });
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current !== undefined) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReducedMotion, isTouch, disableHoverTilt, settings.maxTilt]);

  const shouldFloat = !prefersReducedMotion && !disableFloat;
  const shouldTilt = !prefersReducedMotion && !isTouch && !disableHoverTilt;

  return (
    <div
      ref={containerRef}
      className={`floating-window-container ${shouldFloat ? 'floating-window-float' : ''} ${className}`}
      style={{
        transform: shouldTilt
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${settings.maxTranslate}px)`
          : undefined,
        transition: shouldTilt ? 'transform 0.2s ease-out' : undefined,
      }}
    >
      {children}
    </div>
  );
}
