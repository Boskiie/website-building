"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionLabelProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export default function SectionLabel({
  children,
  color,
  className = "",
}: SectionLabelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  return (
    <div ref={ref} className={`inline-flex items-center gap-3 ${className}`}>
      <motion.span
        className="block h-px bg-sp-gold"
        initial={{ width: 0 }}
        animate={inView ? { width: 32 } : { width: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <span
        className="font-body font-semibold uppercase tracking-[0.2em] text-[0.6875rem]"
        style={color ? { color } : undefined}
      >
        {children}
      </span>
    </div>
  );
}
