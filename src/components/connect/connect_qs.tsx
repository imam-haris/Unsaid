"use client";

import React, { useState } from 'react';
import Image from "next/image";
import { motion, AnimatePresence } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const problemsList1 = [
  { id: 1, title: "Family- The Pressure Push's?", src: '/connect/grid_assets/card_1.png', width: 925, height: 900 },
  { id: 2, title: "Buried under Books and Deadlines?", src: '/connect/grid_assets/card_2.png', width: 1025, height: 1025 },
  { id: 3, title: "Tired of Society's Outdated Rules?", src: '/connect/grid_assets/card_3.png', width: 1040, height: 1040 },
];

const problemsList2 = [
  { id: 4, title: "Friendship Dilemmas", src: '/connect/grid_assets/card_4.png', width: 1040, height: 1040 },
  { id: 5, title: "Love Life in a Tangle?", src: '/connect/grid_assets/card_5.png', width: 1025, height: 1025 },
  { id: 6, title: "Celebrating your Identity", src: '/connect/grid_assets/card_6.png', width: 1040, height: 1040 },
];

const problemsList3 = [
  { id: 7, title: "Healing from Substance Dependence", src: '/connect/grid_assets/card_7.png', width: 1040, height: 1040 },
  { id: 8, title: "Figuring out your Dream Path?", src: '/connect/grid_assets/card_8.png', width: 1040, height: 1040 },
];

interface ProblemCardProps {
  id: number;
  title: string;
  src: string;
  width: number;
  height: number;
  selectedScale: number | null;
  onScaleChange: (scale: number | null) => void;
}

const ProblemCard = ({ id, title, src, width, height, selectedScale, onScaleChange }: ProblemCardProps) => {

  const handleCardClick = () => {
    if (!selectedScale) {
      onScaleChange(3);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`flex flex-col w-full items-center justify-center gap-4 p-3 bg-[#F7F4F2] rounded-4xl transition-all duration-300 cursor-pointer ${selectedScale ? 'shadow-md border-[#E48A39]' : 'hover:shadow-2xl border-transparent'} border-2`}
      onClick={handleCardClick}
    >
      <Image
        src={src}
        alt={title}
        width={width}
        height={height}
        className='w-40 h-auto cursor-pointer'
      />
      <div
        className={`flex flex-col items-center justify-center w-full font-unsaid font-extrabold px-2 py-4 rounded-4xl border-2 transition-all duration-300 ${selectedScale ? 'border-[#E48A39] bg-[#fffaf5]' : 'border-[#74B7C9] bg-transparent'}`}
      >
        <div className="text-center mb-3 min-h-[40px] flex items-center justify-center px-2" style={{ color: selectedScale ? "#E48A39" : "#A1CDD9", fontSize: "16px" }}>{title}</div>

        <div className="flex flex-col items-center gap-2 w-full" onClick={(e) => e.stopPropagation()}>
          <span className="text-[11px] font-bold text-[#736B66] uppercase tracking-wider">Rate Severity (1-5)</span>
          <div className="flex flex-row gap-2 w-full justify-center">
            {[1, 2, 3, 4, 5].map((scale) => (
              <button
                key={scale}
                onClick={(e) => {
                  e.stopPropagation();
                  onScaleChange(scale === selectedScale ? null : scale);
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all cursor-pointer ${selectedScale === scale
                  ? 'bg-[#E48A39] border-[#E48A39] text-white transform scale-110 shadow-md'
                  : 'bg-[#ffffff] border-[#74B7C9] text-[#74B7C9] hover:bg-[#74B7C9] hover:text-white hover:border-[#74B7C9]'
                  }`}
                title={`Rate ${scale} out of 5`}
              >
                {scale}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ConnectQs: React.FC = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const [selectedProblems, setSelectedProblems] = useState<Record<number, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);

  const handleScaleChange = (id: number, scale: number | null) => {
    if (!session?.user) {
      setShowSignInModal(true);
      return;
    }
    setSelectedProblems(prev => {
      const newSelections = { ...prev };
      if (scale === null) {
        delete newSelections[id];
      } else {
        newSelections[id] = scale;
      }
      return newSelections;
    });
  };

  const handleTalkToCounsellor = async () => {
    if (Object.keys(selectedProblems).length === 0) {
      alert("Please select at least one problem to proceed.");
      return;
    }

    setIsSubmitting(true);

    try {
      const allProblems = [...problemsList1, ...problemsList2, ...problemsList3];
      const itemsToSave = Object.entries(selectedProblems).map(([idStr, severity]) => {
        const id = parseInt(idStr);
        const p = allProblems.find(p => p.id === id);
        return { problemId: id, title: p?.title || "Unknown Problem", severity };
      });

      const res = await fetch('/api/user/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problems: itemsToSave })
      });

      if (!res.ok && res.status !== 401) {
        console.error("Failed to save problem severities");
      }
      // Regardless of saving success or 401 Unauthorized, we redirect
      // window.location.href = "/get_in_touch?scroll=contact_counsellor";
      window.location.href = "/get_in_touch";

    } catch (e) {
      console.error(e);
      window.location.href = "/get_in_touch";
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='relative min-h-screen flex flex-col items-center px-34 py-24 bg-transparent gap-12'>

      <div className='flex flex-col items-center gap-5'>
        <div
          className='flex flex-col items-center font-unsaid font-extrabold'
          style={{ color: "#A1CDD9", fontSize: "48px" }}
        >
          <div className='flex flex-row gap-3 text-center flex-wrap justify-center'>
            <div> What is it that is </div> <div style={{ color: "#E48A39" }}> not </div>
          </div>
          <div className="text-center">
            making you smile?
          </div>
        </div>
        <div
          className='font-unsaid font-medium text-center'
          style={{ color: "#736B66", fontSize: "20px" }}
        >
          Your experience matters - pick all that fit & rate severity (1-5)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {problemsList1.map((p) => (
          <ProblemCard
            key={p.id}
            id={p.id}
            title={p.title}
            src={p.src}
            width={p.width}
            height={p.height}
            selectedScale={selectedProblems[p.id] || null}
            onScaleChange={(scale) => handleScaleChange(p.id, scale)}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {problemsList2.map((p) => (
          <ProblemCard
            key={p.id}
            id={p.id}
            title={p.title}
            src={p.src}
            width={p.width}
            height={p.height}
            selectedScale={selectedProblems[p.id] || null}
            onScaleChange={(scale) => handleScaleChange(p.id, scale)}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
        {problemsList3.map((p) => (
          <ProblemCard
            key={p.id}
            id={p.id}
            title={p.title}
            src={p.src}
            width={p.width}
            height={p.height}
            selectedScale={selectedProblems[p.id] || null}
            onScaleChange={(scale) => handleScaleChange(p.id, scale)}
          />
        ))}
      </div>

      <button
        className='flex items-center justify-center mt-6 bg-[#A1CDD9] px-8 py-4 gap-2 rounded-4xl hover:bg-[#E48A39] transition-colors cursor-pointer shadow-sm hover:shadow-md'
        onClick={handleTalkToCounsellor}
        disabled={isSubmitting}
      >
        <div
          className='font-unsaid font-extrabold flex flex-row items-center gap-2'
          style={{ color: "#FFFFFF", fontSize: "18px" }}
        >
          {isSubmitting ? "Saving..." : "Talk to a Counsellor"}
        </div>
        {!isSubmitting && (
          <Image
            src="/talk_to_counsellor_logo.svg"
            alt='Talk to Counsellor arrow'
            width={24}
            height={24}
            className='w-6'
          />
        )}
      </button>

      {/* Sign In Modal */}
      <AnimatePresence>
        {showSignInModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setShowSignInModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="bg-white rounded-4xl p-10 max-w-md w-full mx-4 shadow-2xl flex flex-col items-center gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-20 h-20 bg-[#FFF3E8] rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E48A39" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className="flex flex-col items-center gap-2">
                <h3 className="font-unsaid font-extrabold text-[#A1CDD9] text-2xl text-center">
                  Sign in to continue
                </h3>
                <p className="font-unsaid font-medium text-[#736B66] text-center text-sm">
                  Please sign in first to select your problems and get matched with the right counsellor.
                </p>
              </div>
              <div className="flex flex-row gap-3 w-full">
                <button
                  onClick={() => setShowSignInModal(false)}
                  className="flex-1 px-6 py-3 rounded-full border-2 border-[#A1CDD9] text-[#A1CDD9] font-unsaid font-bold hover:bg-[#f0f9fb] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => router.push('/signin')}
                  className="flex-1 px-6 py-3 rounded-full bg-[#E48A39] text-white font-unsaid font-bold hover:bg-[#d47a2e] transition-colors cursor-pointer shadow-md"
                >
                  Sign In
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConnectQs;