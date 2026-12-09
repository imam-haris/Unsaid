"use client";

import Image from "next/image";
import Navbar from "@/components/navBar_v1";
import Features from "@/components/features";
import GetInTouch from "@/components/getInTouch";
import Footer from "@/components/footer_v1";
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation";
import Connect from "./connect/page";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

function ScrollToConnectHandler() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams?.get("scroll") === "connect") {
      const timer = setTimeout(() => {
        document.getElementById("connect")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return null;
}

export default function Home() {
  const { data: session } = useSession();
  const user = session?.user;
  const router = useRouter();
  //  Common redirect function
  const redirectUser = (loggedInPath: string, guestPath: string) => {
    if (user) {
      // full page reload for clean state
      window.location.href = loggedInPath;
    } else {
      router.push(guestPath);
    }
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col m-0">
      <Suspense fallback={null}>
        <ScrollToConnectHandler />
      </Suspense>
      {/* <div className="fixed w-full z-50">
        <Navbar />
      </div> */}

      <style>{`
        .boat-bobbing {
          animation: bobbing 1.2s ease-in-out infinite;
        }
        @keyframes bobbing {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .river-overlay {
          position: absolute;
          top: 0;
          left: -2%;
          width: 104%;
          height: 100%;
          mask-image: linear-gradient(to bottom, transparent 65%, black 85%);
          -webkit-mask-image: linear-gradient(to bottom, transparent 65%, black 85%);
          animation: river-swell 6s ease-in-out infinite;
          transform-origin: bottom center;
        }
        @keyframes river-swell {
          0%, 100% {
            transform: scale(1) translateY(0);
          }
          50% {
            transform: scale(1.02, 1.05) translateY(3px);
          }
        }
      `}</style>
      <div style={{ width: "100%", overflow: "hidden", position: "relative" }}>
        {/* Base Image (Static sky, boat, and people) */}
        <Image
          src="/home/home_page_pc.png"
          alt="Landing Page"
          width={1920}
          height={1080}
          className="boat-bobbing"
          style={{ width: "100%", height: "auto", display: "block" }}
          priority
        />
        {/* River Overlay (Animated swelling water) synced with bobbing */}
        <div className="boat-bobbing" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
          <Image
            src="/home/home_page_pc.png"
            alt="River Overlay"
            width={1920}
            height={1080}
            className="river-overlay"
            style={{ width: "100%", height: "auto", objectFit: "cover" }}
            priority
          />
        </div>
      </div>

      {/* <div className="flex flex-col px-48 py-36 items-center justify-center align-middle"> */}
      {/* <h1
          className="font-unsaid font-extrabold mb-16"
          style={{ color: "#A1CDD9", fontSize: "60px" }}
        >
          Our Story
        </h1>
        <p
          className="flex flex-col justify-center items-center text-center px-50 font-unsaid"
          style={{ color: "#736B66", fontSize: "20px" }}
        >
          At Unsaid, we believe that every emotion, every struggle, and every
          unspoken thought deserves to be acknowledged. Our journey began with a
          simple yet powerful idea—to create a safe and supportive platform for
          those navigating anxiety, stress, and mental well-being. We understand
          that sometimes, words fail us, but feelings remain. That&apos;s why we
          built Unsaid—a space where guidance, support, and healing come
          together.
        </p> */}

      {/*  Get Started button */}
      {/* <button
          className="flex flex-row bg-[#A1CDD9] rounded-full font-unsaid mt-16 px-8 py-4 gap-3 cursor-pointer"
          onClick={() => redirectUser("/connect", "/signin")}
        >
          <div
            className="font-unsaid font-extrabold text-left"
            style={{ color: "#fff", fontSize: "18px" }}
          >
            Get Started
          </div>
          <Image
            src="/right_arrow.svg"
            alt="Arrow"
            width={20}
            height={27}
            className="w-5"
          />
        </button> */}
      {/* </div> */}

      {/* <div className="w-full">
        <Features />
      </div>

      <div className="w-full">
        <GetInTouch />
      </div> */}
      <div id="connect">
        <Connect />
      </div>

      {/* Anxiety Test section */}

      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
}