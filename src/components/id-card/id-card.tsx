
"use client";

import { motion, useMotionValue } from "motion/react";

import IDCardContent from "./id-card-content";
import IDCardLanyard from "./id-card-lanyard";

export default function IDCard() {
  // Shared motion values for the card and lanyard.
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  return (
    <div className="relative flex h-[600px] w-full items-start justify-center overflow-hidden">

      {/* Background glow */}
      <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D49AAA]/20 blur-3xl" />

      {/* Lanyard shares the exact same motion values */}
      <IDCardLanyard x={x} y={y} />

      {/* Fixed top attachment */}
      <div className="absolute left-1/2 top-0 z-10 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-[#A52D50] bg-white shadow-md" />

      {/* Draggable ID Card */}
      <motion.div
        drag
        dragConstraints={{
          left: -120,
          right: 120,
          top: 0,
          bottom: 230,
        }}
        dragElastic={0.04}
        dragMomentum={false}
        dragSnapToOrigin
        className="absolute left-1/2 top-[170px] z-20 cursor-grab active:cursor-grabbing"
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
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#A52D50]/10 bg-white/85 px-5 py-2 text-xs font-medium text-[#A52D50] shadow-sm backdrop-blur-sm">
        ✦ Grab & drag the ID card
      </div>
    </div>
  );
}
