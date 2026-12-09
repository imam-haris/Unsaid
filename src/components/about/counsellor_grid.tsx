"use client";

import React from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Video } from "lucide-react";

import { counsellors } from "@/constants/counsellors";
import { resolvePatientCallId } from "@/lib/meeting";

// Reusable CounsellorCard component
const CounsellorCard: React.FC<typeof counsellors[0]> = ({ name, title, img, socials }) => {
  const { data: session } = useSession();
  const router = useRouter();

  const handleStartCall = async () => {
    if (!session?.user?.id) {
      router.push("/signin");
      return;
    }

    if (session.user.role === "COUNSELLOR") {
      router.push("/dashboard");
      return;
    }

    const result = await resolvePatientCallId(session.user.id);
    if (result.callId) {
      router.push(`/meeting/${result.callId}`);
    } else {
      alert(result.error || "Unable to start video call.");
    }
  };

  return (
    <div className="group flex flex-col items-start p-4 rounded-4xl gap-4 w-full bg-white hover:bg-[#A1CDD9] hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <div className="relative h-[300px] w-full rounded-4xl overflow-hidden">
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Quick Call Button on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
          <button
            onClick={handleStartCall}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#A1CDD9] font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <Video size={20} />
            <span>Start Video Call</span>
          </button>
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col items-start w-full">
        <div className="flex justify-between items-start w-full">
          <div
            className="font-unsaid font-extrabold text-[#A1CDD9] group-hover:text-white transition-all duration-300 cursor-pointer"
            style={{ fontSize: "20px" }}
            onClick={() => (window.location.href = "/counsellor")}
          >
            {name}
          </div>
          <button
            onClick={handleStartCall}
            className="p-2 rounded-full bg-[#F7F4F2] text-[#926247] hover:bg-[#FB8728] hover:text-white transition-colors cursor-pointer"
            title="Video Call"
          >
            <Video size={18} />
          </button>
        </div>
        <div
          className="font-unsaid font-semibold"
          style={{ color: "#926247", fontSize: "12px" }}
        >
          {title}
        </div>
      </div>

      {/* Socials */}
      <div className="flex flex-row gap-4">
        {socials.map((s, idx) => (
          <Image
            key={idx}
            src={s.icon}
            alt={s.alt}
            width={48}
            height={48}
            className="rounded-full w-10 cursor-pointer p-2 bg-[#F7F4F2] hover:bg-white transition-colors"
            onClick={() => (window.location.href = s.link)}
          />
        ))}
      </div>
    </div>
  );
};

const Counsellor_Grid: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center m-5 rounded-4xl px-20 py-24 gap-12 bg-[#F7F4F2]">
      {/* Heading */}
      <div
        className="font-unsaid font-extrabold"
        style={{ color: "#A1CDD9", fontSize: "60px" }}
      >
        Meet Our Counsellors
      </div>

      {/* Grid */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full overflow-y-auto p-10 custom-scrollbar "
        // onClick={() => (window.location.href = "/counsellor")}
        style={{ maxHeight: "calc(2 * 370px)" }}
      >
        {counsellors.map((c, index) => (
          <CounsellorCard key={index} {...c} />
        ))}
      </div>

      {/* Hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* Chrome, Safari, WebKit */
        }
      `}</style>

      {/* Custom Scrollbar */}
      <style jsx>{`
        /* Custom Scrollbar for WebKit browsers (Chrome, Edge, Safari) */
        .custom-scrollbar::-webkit-scrollbar {
          width: 10px; /* scrollbar thickness */
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f7f4f2; /* background track color */
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #a1cdd9; /* draggable thumb color */
          border-radius: 10px;
          border: 2px solid #f7f4f2; /* padding effect */
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #7db7c7; /* hover effect */
        }

        /* For Firefox */
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #a1cdd9 #f7f4f2;
        }
      `}</style>
    </div>
  );
};

export default Counsellor_Grid;