import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function AnxietyFeature() {
    const { data: session } = useSession();
    const user = session?.user;
    const router = useRouter();
    const redirectUser = (loggedInPath: string, guestPath: string) => {
        if (user) {
            window.location.href = loggedInPath;
        }
        else {
            router.push(guestPath);
        }
    }
    return (
        <div className="flex flex-row items-center rounded-4xl m-6 px-28 py-16 gap-24 bg-[#F4A258]">
            <div className="flex flex-1">
                <div className="flex flex-col rounded-full px-32 py-8 gap-4 items-center bg-white">
                    <Image
                        src="/Fprint.svg"
                        alt="fingerPrint"
                        width={112}
                        height={102}
                        className="w-28"
                    />
                    <div
                        className="font-unsaid font-bold"
                        style={{ color: "#A1CDD9", fontSize: "16px" }}
                    >
                        Every fingerprint has it&apos;s own story to tell.
                    </div>
                </div>
            </div>

            <div className="flex flex-col flex-1 gap-4">
                <div
                    className="font-unsaid font-extrabold"
                    style={{ color: "#fff", fontSize: "48px" }}
                >
                    Ready to check in with yourself?
                </div>
                <div>
                    {/*  Anxiety Test button */}
                    <button
                        className="font-unsaid font-extrabold rounded-full px-8 py-4 bg-[#A1CDD9] cursor-pointer"
                        style={{ color: "#fff", fontSize: "18px" }}
                        onClick={() => redirectUser("/connect/test", "/signin")}
                    >
                        Take the Anxiety Test
                    </button>
                </div>
            </div>
        </div>

    )
}