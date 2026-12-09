"use client"

import React, { useState } from 'react';
import Image from 'next/image';

const Footer: React.FC = () => {
    const [feedback, setFeedback] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmitFeedback = async () => {
        if (!feedback.trim() || isSubmitting) return;
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: feedback }),
            });
            if (res.ok) {
                setFeedback("");
                alert("Thank you for your feedback!");
            } else {
                alert("Failed to send feedback. Please try again.");
            }
        } catch (e) {
            console.error(e);
            alert("An error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <footer className='flex flex-col items-center rounded-t-4xl bg-[#A1CDD9] relative overflow-hidden'>

            <div className='flex flex-col items-center px-32 py-12 z-50' suppressHydrationWarning>
                <div className='flex flex-col items-center justify-center gap-8 p-4 w-full'>
                    <Image
                        src="/unsaid_logo_white.svg"
                        alt="Unsaid Logo"
                        width={176}
                        height={176}
                        className="w-44"
                    />
                    <form 
                        className='flex flex-row gap-2 w-full max-w-lg'
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleSubmitFeedback();
                        }}
                    >
                        <div className='flex flex-row font-unsaid font-medium rounded-full p-4 flex-1 items-center bg-[#372315] text-white'
                            style={{ color: "#C9C7C5", fontSize: "18px" }}
                        >
                            <Image
                                src="/footer/mail_icon.svg"
                                alt="mail"
                                width={24}
                                height={24}
                                className="mr-3"
                            />
                            <input 
                                type="text"
                                placeholder="Leave a Message"
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                className='bg-transparent border-none outline-none text-white w-full placeholder:text-[#C9C7C5]'
                                disabled={isSubmitting}
                            />
                        </div>
                        <button 
                            type="submit"
                            disabled={isSubmitting || !feedback.trim()}
                            className='flex items-center justify-center rounded-full p-8 bg-[#E48A39] hover:bg-[#d97c28] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed relative'
                        >
                            <Image
                                src="/right_arrow.svg"
                                alt="Arrow"
                                width={24}
                                height={24}
                                className="absolute"
                            />
                        </button>
                    </form>
                    <div
                        className='flex flex-row min-w-full font-unsaid font-medium gap-12'
                        style={{ color: "#fff", fontSize: "36px" }}
                    >
                        <button
                            className='cursor-pointer hover:text-[#372315] transition-colors'
                            onClick={() => window.location.href = "/"}
                        >
                            <span>
                                Connect
                            </span>
                        </button>

                        <button
                            className='cursor-pointer hover:text-[#372315] transition-colors'
                            onClick={() => window.location.href = "/assessment"}
                        >
                            <span>
                                Assessment
                            </span>
                        </button>

                        <button
                            className='cursor-pointer hover:text-[#372315] transition-colors'
                            onClick={() => window.location.href = "/about"}
                        >
                            <span>
                                About Us
                            </span>
                        </button>

                        <button
                            className='cursor-pointer hover:text-[#372315] transition-colors'
                            onClick={() => window.location.href = "/support"}
                        >
                            <span>
                                Support
                            </span>
                        </button>

                        <button
                            className='cursor-pointer hover:text-[#372315] transition-colors'
                            onClick={() => window.location.href = "/blog"}
                        >
                            <span>
                                Blog
                            </span>
                        </button>
                    </div>
                    <div className='flex flex-row gap-4'>
                        <Image
                            src="/footer/insta_icon.svg"
                            alt="Instagram Icon"
                            width={48}
                            height={48}
                            className="rounded-full w-16 cursor-pointer p-4 border-2 border-white"
                            onClick={() => window.location.href = "/insta"}
                        />
                        <Image
                            src="/footer/facebook_icon.svg"
                            alt="Facebook Icon"
                            width={48}
                            height={48}
                            className="rounded-full w-16 cursor-pointer p-4 border-2 border-white"
                            onClick={() => window.location.href = "/meta"}
                        />
                        <Image
                            src="/footer/twitter_icon.svg"
                            alt="Twitter Icon"
                            width={48}
                            height={48}
                            className="rounded-full w-16 cursor-pointer p-4 border-2 border-white"
                            onClick={() => window.location.href = "/twitter"}
                        />
                    </div>
                </div>
            </div>
            <div
                className='flex flex-row items-center gap-4 mb-8 font-unsaid font-black z-50'
                style={{ color: "#fff", fontSize: "14px" }}
            >
                <div
                    className="text-left"
                >
                    COPYRIGHT 2025, ALL RIGHTS RESERVED
                </div>
                <div className='rounded-full bg-[#926247] w-2 h-2'></div>
                <div
                    className="text-left cursor-pointer"
                    onClick={() => window.location.href = "/privacy"}
                >
                    TERMS & CONDITIONS
                </div>
                <div className='rounded-full bg-[#926247] w-2 h-2'></div>
                <div
                    className="text-left cursor-pointer"
                    onClick={() => window.location.href = "/privacy"}
                >
                    PRIVACY POLICY
                </div>
            </div>
            <Image
                src="/footer/footer_bg.svg"
                alt="footer bg"
                width={1200}
                height={400}
                className="absolute inset-0 w-full h-full object-cover rounded-t-4xl"
                style={{ zIndex: 0 }}
            />
        </footer>
    );
};

export default Footer;