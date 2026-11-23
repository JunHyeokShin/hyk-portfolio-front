import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

export const interTight = Inter_Tight({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter-tight",
});

export const pretendard = localFont({
  src: "./PretendardVariable.woff2",
  weight: "45 930",
  variable: "--font-pretendard",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jetbrains-mono",
});
