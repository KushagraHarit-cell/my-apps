import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import NoiseTexture from "@/components/NoiseTexture";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Kushagra Harit — Senior Product Designer & Creative Developer",
  description: "Building modern websites, premium web experiences, and high-converting digital products for ambitious brands worldwide.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#050505] text-[#FFFFFF] font-sans selection:bg-purple-500/30 selection:text-white">
        <SmoothScroll>
          <NoiseTexture />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
