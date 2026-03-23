"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function CountdownSection() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-03-28T18:00:00");
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate.getTime() - now;

      if (diff <= 0) return;

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="flex justify-center items-center m-0">
      <div className="relative w-[320px] md:w-95">
        <Image
          src="/countdown.png"
          alt="countdown frame"
          width={400}
          height={600}
          className="w-full"
        />

        <div className="absolute top-10 inset-0 flex flex-col items-center justify-center text-[#5B0F1A]">
          <div className="grid grid-cols-4 gap-3 text-center mb-4  w-[60%] " dir="ltr">
            <div>
              <p className="text-2xl font-bold ">{time.days}</p>
             
            </div>
            <div>
              <p className="text-2xl font-bold">{time.hours}</p>
            
            </div>
            <div>
              <p className="text-2xl font-bold">{time.minutes}</p>
             
            </div>
            <div>
              <p className="text-2xl font-bold">{time.seconds}</p>
             
            </div>

          </div>

       

        </div>
      </div>
    </section>
  );
}