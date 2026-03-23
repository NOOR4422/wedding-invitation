"use client";

import Image from "next/image";

export default function RSVPSection() {
    const handleClick = () => {
        window.open(
            "https://docs.google.com/forms/d/e/1FAIpQLSeDAvzVfWT6jbRUH5Rszg9OtNlfX5m9DZa-o-A4Kz6NKu1EnQ/viewform?usp=dialog",
            "_blank"
        );
    };

    return (
        <section className="flex flex-col items-center justify-center my-10">
            <div className="mb-8 w-[95%] md:w-1/3">
                <Image
                    src="/rsvp.png"
                    alt="RSVP Card"
                    width={500}
                    height={300}
                    className="w-full h-auto drop-shadow-2xl"
                />
            </div>

            <button
                onClick={handleClick}
                className="bg-[#e9e3d5] cursor-pointer shadow-xl border-2 border-[var(--burgundy)] text-[var(--burgundy)] px-6 py-3 rounded-full text-xl font-medium tracking-widest hover:scale-105 hover:shadow-2xl transition"
            >
                Click To RSVP
            </button>
        </section>
    );
}