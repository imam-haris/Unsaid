"use client";
import Counsellor_Grid from "@/components/about/counsellor_grid";
import { useRef } from "react";
import Footer_v1 from "@/components/footer_v1";
import Navbar_v2 from "@/components/navBar_v2";
import Image from "next/image";
export default function CounsellorsList() {
    const AllCounsellorRef = useRef<HTMLDivElement | null>(null);

    return (
        <div className="relative w-full flex flex-col items-center justify-center min-h-screen overflow-hidden m-0">
            <div className="w-full min-h-20 z-50">
                <Navbar_v2 />
            </div>

            <div className='flex flex-col items-center px-72 py-4 justify-center w-full'>
                <Image
                    src="/about/about_image.png"
                    alt="About Us"
                    width={500}
                    height={300}
                    className='w-3xl'
                />
                <div
                    className='font-unsaid font-extrabold'
                    style={{ color: "#A1CDD9", fontSize: "60px" }}
                >
                    Meet the heart of our <span style={{ color: "#FB8728" }}>practice</span>
                </div>
                <div
                    className='font-unsaid font-medium'
                    style={{ color: "#P48A39", fontSize: "20px" }}>
                    Our counselors are here to listen, support, and guide you with care.
                </div>

            </div>

            <div ref={AllCounsellorRef} >
                <Counsellor_Grid />
            </div>
            <div className="w-full">
                <Footer_v1 />
            </div>
        </div>
    )
}