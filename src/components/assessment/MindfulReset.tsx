"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";

interface MindfulResetProps {
  onClose: () => void;
}

export default function MindfulReset({ onClose }: MindfulResetProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          playsInline
          className="w-full h-full object-cover opacity-80"
        >
          <source src="/assessment/mindful_reset.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 bg-black/30 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-black/50 transition-all group border border-white/10"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white/80 group-hover:text-white"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      {/* Content Overlay */}
      <div className="relative z-40 text-center pointer-events-none px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h2 className="text-4xl md:text-6xl font-unsaid font-bold text-white drop-shadow-lg mb-4">
            Mindful Reset
          </h2>
          <p className="text-xl text-white/90 font-medium drop-shadow-md max-w-lg mx-auto">
            Take a deep breath and let go of any tension. Allow this moment to reset your mind.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
