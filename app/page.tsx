"use client";

import { useState } from "react";
import Envelope from "@/components/Envelope";
import InvitationCard from "@/components/InvitationCard";
import SaveTheDate from "@/components/SaveTheDate";
import CountdownSection from "@/components/Countdown";
import RSVPSection from "@/components/RSVP";

export default function Home() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="min-h-screen  flex items-center justify-center overflow-hidden">
      {!opened ? (
        <Envelope onOpen={() => setOpened(true)} />
      ) : (
        <div className="w-full">
          <InvitationCard />
          <SaveTheDate />
          <CountdownSection/>
           <RSVPSection />
        </div>
      )}
    </main>
  );
}