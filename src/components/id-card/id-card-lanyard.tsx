"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

interface IDCardLanyardProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
  cardTop?: number;
}

export default function IDCardLanyard({
  x,
  y,
  cardTop = 160,
}: IDCardLanyardProps) {
  // Read the card's exact position on every animation frame.
  const strapPath = useTransform(() => {
    const offsetX = x.get();
    const offsetY = y.get();

    const anchorX = 250;
    const anchorY = 12;

    const endX = anchorX + offsetX;
    const endY = cardTop + offsetY;

    const curve = Math.min(Math.abs(offsetY) * 0.12, 28);

    return `
      M ${anchorX} ${anchorY}
      C ${anchorX - 8 + offsetX * 0.28} ${60 + curve},
        ${endX + 16} ${endY - 70},
        ${endX} ${endY}
    `;
  });

  return (
    <svg
      className="pointer-events-none absolute left-1/2 top-0 h-[660px] w-[500px] max-w-none -translate-x-1/2 overflow-visible"
      viewBox="0 0 500 660"
      aria-hidden="true"
    >
      {/* Natural strap shadow */}
      <motion.path
        d={strapPath}
        fill="none"
        stroke="#351525"
        strokeWidth="12"
        strokeOpacity="0.14"
        strokeLinecap="round"
      />

      {/* Main fabric strap */}
      <motion.path
        d={strapPath}
        fill="none"
        stroke="#7D1E3B"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Fabric highlight */}
      <motion.path
        d={strapPath}
        fill="none"
        stroke="#D49AAA"
        strokeWidth="2"
        strokeOpacity="0.75"
        strokeLinecap="round"
      />

      {/* Fixed top metal attachment */}
      <circle cx="250" cy="12" r="11" fill="#351525" opacity="0.12" />
      <circle cx="250" cy="12" r="8" fill="#A52D50" />
      <circle cx="250" cy="12" r="3" fill="#F5F5F5" />

      {/* Connector follows the card exactly */}
      <motion.g style={{ x, y }}>
        <rect
          x="241"
          y={cardTop - 7}
          width="18"
          height="13"
          rx="4"
          fill="#C5A36B"
          stroke="#A17B42"
          strokeWidth="1"
        />
        <rect
          x="246"
          y={cardTop - 5}
          width="8"
          height="9"
          rx="2"
          fill="#F5E4BD"
        />
      </motion.g>
    </svg>
  );
}
