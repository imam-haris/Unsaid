"use client";

import React from "react";
import Image from "next/image";
import Connect_QS from "@/components/connect/connect_qs";
import CounsellingMode from "@/components/connect/mode_counselling";
import HealingJourney from "@/components/connect/healing_journey";
import Navbar_v2 from "@/components/navBar_v2";
import Footer_v2 from "@/components/footer_v2";
import AnxietyFeature from "@/components/AnxietyFeature";

export default function Connect() {
  return (
    <div className="relative w-full flex flex-col items-center justify-center min-h-screen overflow-hidden m-0">
      <div className="w-full min-h-20 z-50">
        <Navbar_v2 />
      </div>

      <div className="w-full">
        <Connect_QS />
      </div>

      <div className="w-full">
        <CounsellingMode />
      </div>

      {/* <div className="w-full">
        <AnxietyFeature />
      </div> */}

      {/* <div className="w-full px-4">
        <HealingJourney />
      </div> */}

      <div className="w-full py-2 px-4">
        <div className="flex flex-col py-24 gap-10 rounded-4xl bg-[#FACC15] overflow-hidden">

          {/* Left to Right */}
          <div className="scrolling-text_1 flex flex-row gap-4 items-center">

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              A
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              Mind
            </div>

            <div className="flex items-center justify-center bg-white py-6 px-10 rounded-full">
              <Image
                src="/Fprint.svg"
                alt="Fingerprint Logo"
                width={112}
                height={102}
                className="w-16"
              />
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              is
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              a
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              mind
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              heal
            </div>
          </div>

          {/* Right to Left */}
          <div className="scrolling-text_2 flex flex-row gap-4 items-center">

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              A
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              Mind
            </div>

            <div className="flex items-center justify-center bg-white py-6 px-10 rounded-full">
              <Image
                src="/Fprint.svg"
                alt="Fingerprint Logo"
                width={112}
                height={102}
                className="w-16"
              />
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              is
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              a
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              mind
            </div>

            <div
              className="font-unsaid font-extrabold bg-[#EAB308] rounded-full px-8 py-4"
              style={{ color: "#FFFFFF", fontSize: "72px" }}
            >
              heal
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .scrolling-text_1 {
          white-space: nowrap;
          overflow: hidden;
          animation: scroll_1 10s linear infinite;
        }

        .scrolling-text_2 {
          white-space: nowrap;
          overflow: hidden;
          animation: scroll_2 10s linear infinite;
        }

        @keyframes scroll_1 {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes scroll_2 {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .scrolling-text_1:hover,
        .scrolling-text_2:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .scrolling-text_1,
          .scrolling-text_2 {
            animation: none;
            transform: translateX(0);
          }
        }
      `}</style>

      {/* <div className="w-full">
        <Footer_v2 />
      </div> */}
    </div>
  );
}