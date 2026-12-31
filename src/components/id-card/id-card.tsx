"use client";

import { motion, useMotionValue } from "motion/react";
import IDCardContent from "./id-card-content";
import IDCardLanyard from "./id-card-lanyard";

export default function IDCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  return (
    <div className="relative flex h-[600px] w-full items-start justify-center overflow-visible sm:h-[660px]">
      {/* Lanyard */}
      <IDCardLanyard x={x} y={y} cardTop={150} />

      {/* Hanging point */}
      <div className="absolute left-1/2 top-0 z-10 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-[#A52D50] bg-white shadow-sm" />

      {/* Draggable ID Card */}
      <motion.div
        drag
        dragConstraints={{
          left: -90,
          right: 90,
          top: 0,
          bottom: 120,
        }}
        dragElastic={0.05}
        dragMomentum={false}
        dragSnapToOrigin
        className="absolute left-1/2 top-[150px] z-30 cursor-grab active:cursor-grabbing"
        style={{
          x,
          y,
          marginLeft: -130,
          touchAction: "none",
        }}
      >
        <IDCardContent />
      </motion.div>

      {/* Instruction */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E9DCE1] bg-white px-4 py-2 text-xs font-medium text-[#A52D50] shadow-sm">
        Grab &amp; drag the ID card
      </div>
    </div>
  );
}
