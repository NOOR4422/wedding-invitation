import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  onOpen: () => void;
};

export default function Envelope({ onOpen }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen  text-center px-4">
      <div className="mb-6 border border-white/60 text-white/60 w-16 h-16 rounded-full flex items-center justify-center text-xl">
        NM
      </div>
      <h1 className="text-white text-5xl md:text-6xl  mb-4">
        Nour & Moamen
      </h1>
      <p className="text-white/80 text-xl mb-4">
        ! are getting married
      </p>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpen}
        className="cursor-pointer"
      >
        <Image
          src="/envelope.jpeg"
          alt="wedding envelope"
          width={420}
          height={260}
          className="drop-shadow-2xl"
        />
      </motion.div>

      <p className="text-white mt-5 tracking-widest text-base opacity-70">
        ...  Click To Open
      </p>

    </div>
  );
}