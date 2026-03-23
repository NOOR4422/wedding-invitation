import Image from "next/image";
import { motion } from "framer-motion";

export default function InvitationCard() {
  return (
    <div className="relative flex items-end justify-center min-h-[85vh] md:min-h-[65vh] lg:min-h-[90vh] mt-5 w-[85%] mx-auto md:w-auto overflow-hidden">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: -100, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute z-10"
      >
        <Image
          src="/invitation.jpeg"
          alt="invitation card"
          width={400}
          height={180}
          className="shadow-2xl rounded-lg h-110 md:h-120 object-cover object-top"
        />
      </motion.div>

      <div className="relative z-20">
        <Image
          src="/envelope-open.png"
          alt="open envelope"
          width={420}
          height={260}
          className="drop-shadow-2xl"
        />
      </div>


 </div>
 
  );
}