import { Cormorant_Garamond, Great_Vibes, Poppins } from "next/font/google";

export const serif = Cormorant_Garamond({
  subsets: ["latin"],
});

export const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export const buttonFont = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
});