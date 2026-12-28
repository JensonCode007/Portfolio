import "@fontsource-variable/space-grotesk";
import type { Metadata } from "next";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: "Jenson T Rajan — Software Engineer",
  description: "Portfolio of Jenson T Rajan, a software engineer building high-performance backends, AI architectures, and interactive web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{__html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}"}}/>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
