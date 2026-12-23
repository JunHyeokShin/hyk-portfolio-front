import "@/_app/styles/global.css";

import type { Metadata, Viewport } from "next";

import { interTight, jetbrainsMono, pretendard } from "@/_app/fonts";
import { QueryProvider } from "@/_app/query-client";
import { SmoothScroll } from "@/_app/smooth-scroll";
import { SpeedDial } from "@/shared/ui/speed-dial";

export const metadata: Metadata = {
  title: {
    default: "HYK Portfolio",
    template: "%s | HYK Portfolio",
  },
  description: "HYK's Portfolio Website.",
  authors: [{ name: "HYK" }],
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${interTight.variable} ${pretendard.variable} ${jetbrainsMono.variable}`}>
      <body>
        <SmoothScroll />
        <div style={{ isolation: "isolate" }}>
          <QueryProvider>{children}</QueryProvider>
        </div>
        <SpeedDial />
      </body>
    </html>
  );
}
