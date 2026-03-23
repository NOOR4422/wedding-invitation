import type { Metadata } from "next";
import "./globals.css";
import { serif } from "./fonts";


export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "You are cordially invited to our big day!",
  icons: {
    icon: "/logo.png", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl">
      <body className={`${serif.className}   antialiased`}>
        {children}
      </body>
    </html>
  );
}
