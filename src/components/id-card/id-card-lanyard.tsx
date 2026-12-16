
"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

interface IDCardLanyardProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

export default function IDCardLanyard({ x, y }: IDCardLanyardProps) {
  // Read the card's exact position on every animation frame.
  const strapPath = useTransform(() => {
    const offsetX = x.get();
    const offsetY = y.get();

    const anchorX = 250;
    const anchorY = 12;

    const endX = anchorX + offsetX;
    const endY = 170 + offsetY;

    const curve = Math.min(Math.abs(offsetY) * 0.12, 28);

    return `
      M ${anchorX} ${anchorY}
      C ${anchorX - 8 + offsetX * 0.28} ${65 + curve},
        ${endX + 18} ${endY - 75},
        ${endX} ${endY}
    `;
  });

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      viewBox="0 0 500 600"
      preserveAspectRatio="none"
    >
      {/* Natural strap shadow */}
      <motion.path
        d={strapPath}
        fill="none"
        stroke="#351525"
        strokeWidth="12"
        strokeOpacity="0.16"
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
        strokeOpacity="0.8"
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
          y="163"
          width="18"
          height="13"
          rx="4"
          fill="#C5A36B"
          stroke="#A17B42"
          strokeWidth="1"
        />
        <rect
          x="246"
          y="165"
          width="8"
          height="9"
          rx="2"
          fill="#F5E4BD"
        />
      </motion.g>
    </svg>
  );
}
