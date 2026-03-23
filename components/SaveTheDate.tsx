import { script, serif } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import { CiHeart } from "react-icons/ci";

export default function SaveTheDate() {
    return (
        <section className={`w-full  text-center mt-16 px-6 `}>

            <div className={`w-full max-w-xl m-auto ${script.className}`}>
                <h2 className="text-4xl md:text-5xl  mb-8 tracking-wide">
                    Save The Date
                </h2>

                <div className="text-white space-y-2 mb-10">
                    <p className="text-5xl font-semibold">28</p>
                    <p className="text-3xl tracking-widest">March</p>
                    <p className="text-2xl opacity-80">2026</p>
                </div>

                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="h-px w-1/2 md:w-1/3 bg-white/70"></div>
                    <CiHeart size={22} />
                    <div className="h-px w-1/2 md:w-1/3 bg-white/70"></div>
                </div>
                <p className={`text-white text-2xl mb-6 tracking-wide ${serif.className}`}>
                    Acacia
                </p>
            </div>

            <div className={`mb-10 overflow-hidden  ${script.className}`}>
                <Image
                    src="/hall.png"
                    alt="Mirage Palace Hall"
                    width={800}
                    height={400}
                    className="w-[98%] m-auto object-cover object-center h-150"
                />
            </div>

            <Link
                href="https://maps.app.goo.gl/1nnkEdYVdcpQth697?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#e9e3d5] cursor-pointer shadow-lg text-(--burgundy) px-8 py-3 rounded-full text-2xl font-semibold tracking-widest hover:scale-105 transition inline-block"
            >
                Click for Location
            </Link>

        </section>
    );
}