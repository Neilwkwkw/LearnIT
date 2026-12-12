import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LearnIT | Learn to Code",
  description:
    "LearnIT helps beginner programmers build skills through structured lessons and practical exercises.",
  icons: {
    icon: "/LearnIT.png",
  },
  openGraph: {
    title: "LearnIT | Learn to Code",
    description:
      "Structured coding lessons and practical exercises for beginner programmers.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t="light";try{var s=localStorage.getItem("learnit-theme");if(s==="light"||s==="dark"){t=s}else if(window.matchMedia("(prefers-color-scheme: dark)").matches){t="dark"}}catch(e){if(window.matchMedia("(prefers-color-scheme: dark)").matches){t="dark"}}document.documentElement.setAttribute("data-theme",t)})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
