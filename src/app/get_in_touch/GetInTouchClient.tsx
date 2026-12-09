// Client component to handle useSearchParams and client-side logic
'use client';
import { useSearchParams } from 'next/navigation';
import { motion, useAnimationControls } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import MsgForm from '@/components/GetInTouch/msg_form';
import FAQ from '@/components/GetInTouch/faqs';
import Navbar from '@/components/navBar_v2';
import Footer from '@/components/footer_v1';
import { counsellors } from "@/constants/counsellors";
import { useState } from 'react';
import { Video } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { resolvePatientCallId } from '@/lib/meeting';

export default function GetInTouchClient() {
  const searchParams = useSearchParams();

  // Animation controls
  const mockupControls = useAnimationControls();
  const patientReplyControls = useAnimationControls();
  const doctorReplyControls = useAnimationControls();

  // Ref for form section
  const formRef = useRef<HTMLDivElement | null>(null);
  const CounsellorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (searchParams?.get('scroll') === 'contact_counsellor') {
      setTimeout(() => {
        CounsellorRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 500); // Delay so page renders first
    }
  }, [searchParams]);

  useEffect(() => {
    if (searchParams?.get('scroll') === 'form') {
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 500); // Delay so page renders first
    }
  }, [searchParams]);

  // Scroll handler
  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Trigger animations
  useEffect(() => {
    mockupControls.start({ opacity: 1, transition: { duration: 0.75, ease: 'easeOut' } });
    patientReplyControls.start({ scale: 1, opacity: 1, transition: { duration: 0.75, ease: 'easeOut', delay: 0.2 } });
    doctorReplyControls.start({ scale: 1, opacity: 1, transition: { duration: 0.75, ease: 'easeOut', delay: 0.4 } });
  }, [mockupControls, patientReplyControls, doctorReplyControls]);

  type CounsellorItem = (typeof counsellors)[number];
  const [matchedCounsellors, setMatchedCounsellors] = useState<CounsellorItem[]>([]);
  const [hasProblems, setHasProblems] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  const titleToCategory: Record<string, string> = {
    "Family- The Pressure Push's?": "Family",
    "Buried under Books and Deadlines?": "Academic",
    "Tired of Society's Outdated Rules?": "SocialRules",
    "Friendship Dilemmas": "Friendship",
    "Love Life in a Tangle?": "LoveLife",
    "Celebrating your Identity": "Identity",
    "Healing from Substance Dependence": "Substance",
    "Figuring out your Dream Path?": "Career"
  };

  useEffect(() => {
    const fetchMatches = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('/api/user/problems');
        if (res.ok) {
          const data = await res.json();
          const userProblems = data.problems || [];

          if (userProblems.length > 0) {
            setHasProblems(true);
            // Get categories from user problems
            const categories = (userProblems as { title: string }[]).map(
              (p) => titleToCategory[p.title]
            );
            // Filter counsellors that match any of the categories
            const matches = counsellors.filter(c => categories.includes(c.category));

            // Select 2-3 unique counsellors
            const uniqueMatches = Array.from(new Set(matches.map(c => c.name)))
              .map(name => matches.find(c => c.name === name))
              .filter((c): c is CounsellorItem => Boolean(c))
              .slice(0, 3);

            if (uniqueMatches.length > 0) {
              setMatchedCounsellors(uniqueMatches);
            } else {
              // fallback if some category mapping failed
              setMatchedCounsellors(counsellors.slice(0, 3));
            }
          } else {
            setHasProblems(false);
            setMatchedCounsellors([]);
          }
        } else {
          setHasProblems(false);
          setMatchedCounsellors(counsellors.slice(0, 3));
        }
      } catch (e) {
        console.error("Match error", e);
        setHasProblems(false);
        setMatchedCounsellors(counsellors.slice(0, 3));
      } finally {
        setIsLoading(false);
      }
    };

    fetchMatches();
  }, []);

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
    <div className="relative w-full min-h-screen flex flex-col m-0">
      <div className="fixed w-full z-50">
        <Navbar />
      </div>

      {/* <div className="relative min-h-screen flex flex-row items-center m-4 p-28 bg-transparent gap-36"> */}
      {/* <div className="flex-1 flex flex-col h-full items-start justify-center"> */}
      {/* <h1 className="font-unsaid font-extrabold" style={{ color: '#A1CDD9', fontSize: '60px' }}>
            Let&apos;s Get in Touch with Us.
          </h1>

          <p className="font-unsaid font-medium mt-8" style={{ color: '#736B66', fontSize: '20px' }}>
            Have questions or need assistance? We&apos;re here to help you out every step of the way!
          </p> */}

      <div className="flex flex-row w-full gap-4 mt-12">
        {/* <div className="flex-1 flex flex-col items-start p-0 m-0">
              <div className="flex items-center justify-center rounded-full mb-4 w-10 h-10 bg-[#F0F2E8]">
                <Image
                  src="/getInTouch/location_logo.svg"
                  alt="Location"
                  width={24}
                  height={24}
                  className="w-6 h-6 bg-transparent"
                />
              </div>
              <div className="font-unsaid font-extrabold mb-2" style={{ color: '#A1CDD9', fontSize: '18px' }}>
                Our Address
              </div>
              <div className="font-unsaid font-medium" style={{ color: '#736B66', fontSize: '18px' }}>
                abcd
              </div>
            </div> */}
        {/* <div className="flex-1 flex flex-col items-start p-0 m-0">
              <div className="flex items-center justify-center rounded-full mb-4 w-10 h-10 bg-[#F0F2E8]">
                <Image
                  src="/getInTouch/contact_logo.svg"
                  alt="Contact"
                  width={24}
                  height={24}
                  className="w-6 h-6 bg-transparent"
                />
              </div>
              <div className="font-unsaid font-extrabold mb-2" style={{ color: '#A1CDD9', fontSize: '18px' }}>
                Our Contact Info
              </div>
              <div className="font-unsaid font-medium" style={{ color: '#736B66', fontSize: '18px' }}>
                123456789
              </div>
            </div> */}
      </div>

      {/* Scroll button */}
      {/* <button
            onClick={handleScrollToForm}
            className="flex flex-row rounded-full font-unsaid font-extrabold bg-[#A1CDD9] mt-12 px-8 py-4 gap-3 cursor-pointer hover:bg-[#8BBDCC] shadow-lg transition-all active:scale-95"
          >
            <span className="font-unsaid font-extrabold text-left" style={{ color: '#fff', fontSize: '18px' }}>
              Or Fill the Form Below
            </span>
            <Image src="/right_arrow.svg" alt="Arrow" width={20} height={27} className="w-5 rotate-90" />
          </button> */}
      {/* </div> */}

      {/* <div className="flex-1 flex h-full items-center justify-center">
          <div className="flex items-center justify-center rounded-full bg-[#A1CDD9] w-[500px] h-[500px]">
            <motion.div
              className="absolute rounded-4xl translate-y-40 w-115 z-2"
              initial={{ opacity: 0 }}
              animate={mockupControls}
            >
              <Image src="/getInTouch/unsaid_mockup.svg" alt="Unsaid Mockup" width={460} height={460} />
            </motion.div>

            <div className="flex flex-col">
              <motion.div
                className="absolute -translate-x-32 -translate-y-36 w-96 z-3"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={patientReplyControls}
              >
                <Image src="/getInTouch/patient_reply.svg" alt="Patient Reply" width={384} height={384} />
              </motion.div>

              <motion.div
                className="absolute -translate-x-60 translate-y-0 w-96 z-3"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={doctorReplyControls}
              >
                <Image src="/getInTouch/doctor_reply.png" alt="Doctor Reply" width={384} height={384} />
              </motion.div>
            </div>
          </div>
        </div> */}
      {/* </div> */}

      {/* Wrap MsgForm with ref */}
      {/* <div ref={formRef}>
        <MsgForm />
      </div> */}

      {/* <FAQ /> */}

      <div className="flex flex-col items-center w-full px-48 gap-8 mt-24">
        <div className="flex flex-col items-center gap-2">
          <div className="font-unsaid font-extrabold text-[#A1CDD9] text-center" style={{ fontSize: '48px' }}>
            Recommended Experts for You
          </div>
          <div className="font-unsaid font-medium text-[#736B66] text-center" style={{ fontSize: '18px' }}>
            Based on the challenges you shared, these counsellors can best support you.
          </div>
        </div>

        <div className="w-full">
          {isLoading ? (
            <div className="col-span-full text-center font-unsaid text-[#A1CDD9]">Finding your matches...</div>
          ) : hasProblems === false ? (
            <div className="flex flex-col items-center gap-6 p-12 bg-[#F7F4F2] rounded-4xl w-full border-2 border-dashed border-[#A1CDD9]">
              <div className="font-unsaid font-bold text-[#E48A39] text-center" style={{ fontSize: '24px' }}>
                You haven&apos;t shared any challenges yet!
              </div>
              <p className="font-unsaid text-[#736B66] text-center max-w-md">
                Select the things that are weighing on your mind so we can match you with the right specialist.
              </p>
              <button
                onClick={() => router.push("/?scroll=connect")}
                className="bg-[#A1CDD9] text-white px-10 py-4 rounded-full font-unsaid font-extrabold hover:bg-[#E48A39] transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
              >
                Take me to Selection
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
              {matchedCounsellors.map((c, idx) => (
                <div key={idx} className="group flex flex-col items-start p-6 rounded-4xl gap-4 w-full bg-[#F7F4F2] hover:bg-[#A1CDD9] hover:shadow-xl transition-all duration-300">
                  <div className="relative h-[250px] w-full rounded-4xl overflow-hidden">
                    <Image
                      src={c.img}
                      alt={c.name}
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
                      <button
                        onClick={() => handleStartCall()}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#A1CDD9] font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer"
                      >
                        <Video size={18} />
                        <span>Start Call</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <div className="font-unsaid font-extrabold text-[#A1CDD9] group-hover:text-white transition-all duration-300" style={{ fontSize: '20px' }}>
                      {c.name}
                    </div>
                    <div className="font-unsaid font-semibold text-[#926247] group-hover:text-[#F7F4F2] transition-colors" style={{ fontSize: '12px' }}>
                      {c.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div ref={CounsellorRef} className="flex flex-col items-center justify-center px-3 py-20 gap-4">
        <div className="flex flex-row w-full gap-4">
          {/* <div
            className="group flex flex-col justify-between flex-1 bg-[#F4A258] rounded-4xl p-6 hover:scale-101 transition-all duration-200 bg-no-repeat min-h-80 cursor-pointer"
            style={{
              backgroundImage: "url('/getInTouch/chat_vector.svg')",
              backgroundSize: "auto 110%",
              backgroundPosition: "95% -95%"
            }}
            onClick={() => window.dispatchEvent(new Event('open-chat'))}
          >
            <div className="font-unsaid text-left font-extrabold text-white" style={{ fontSize: '48px' }}>
              Live Chat
            </div>
            <div className="flex flex-col items-end">
              <div className="flex bg-white rounded-full p-5 w-fit cursor-pointer group-hover:scale-110 hover:rotate-45 transition-all duration-200">
                <Image
                  src="/right_blue_arrow.svg"
                  alt="Chat Link"
                  className="w-6 -rotate-45"
                  width={64}
                  height={64}
                />
              </div>
            </div>
          </div> */}
          <div
            className="group flex flex-col justify-between flex-1 bg-[#FB8728] rounded-4xl p-6 hover:scale-101 transition-all duration-200 bg-no-repeat min-h-80 cursor-pointer"
            style={{
              backgroundImage: "url('/getInTouch/calling_vector.svg')",
              backgroundSize: "auto 110%",
              backgroundPosition: "95% -95%",
            }}
            onClick={() => handleStartCall()}
          >
            <div className="font-unsaid text-left font-extrabold text-white" style={{ fontSize: '48px' }}>
              Audio Call
            </div>
            <div className="flex flex-col items-end">
              <div className="flex bg-white rounded-full p-5 w-fit cursor-pointer group-hover:scale-110 hover:rotate-45 transition-all duration-200">
                <Image
                  src="/right_blue_arrow.svg"
                  alt="Audio Link"
                  className="w-6 -rotate-45"
                  width={64}
                  height={64}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col items-start justify-between w-full bg-[#FACC15] rounded-4xl px-32 py-12 cursor-pointer hover:scale-101 transition-all duration-200 bg-no-repeat"
          style={{
            backgroundImage: "url('/getInTouch/video_vector.svg')",
            backgroundSize: "auto 120%",
            backgroundPosition: "95% -95%"
          }}
          onClick={() => handleStartCall()}
        >
          <div className="font-unsaid w-full text-left font-extrabold text-[#74B7C9]" style={{ fontSize: '48px' }}>
            Video Call
          </div>
          <div className="flex flex-row w-full">
            <div
              className="flex flex-1/2 w-fit font-unsaid text-left font-medium text-[#736B66]"
              style={{ fontSize: '20px' }}
            >
              You can connect with professional counselors via video call, ensuring a safe and confidential environment for support.
            </div>
            <div className="flex flex-1/2"></div>
          </div>
        </div>
      </div>
      {/* <div
            className="group flex flex-col flex-1 items-start justify-between rounded-4xl p-6 gap-4 bg-[#A1CDD9] hover:scale-105 transition-transform bg-no-repeat bg-right bg-contain"
            style={{
              backgroundImage: "url('/assessment/ready_talk_image.svg')",
              backgroundSize: "auto 100%",
            }}
          ></div> */}

      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
}