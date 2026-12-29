import type { Metadata } from "next";
import { Space_Grotesk, Fira_Code } from "next/font/google";
import SmoothScroll from "@/components/shared/SmoothScroll";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grant | Software Engineer",
  description:
    "Grant's personal portfolio website showcasing his skills, projects, and experiences as a software engineer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${firaCode.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh w-full flex-col overflow-x-hidden">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
