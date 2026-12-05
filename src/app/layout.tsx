import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const archivo = localFont({
  src: [
    {
      path: "../../public/fonts/archivo/Archivo-Light.ttf",
      weight: "300",
    },
    {
      path: "../../public/fonts/archivo/Archivo-Regular.ttf",
      weight: "400",
    },
    {
      path: "../../public/fonts/archivo/Archivo-Medium.ttf",
      weight: "500",
    },
    {
      path: "../../public/fonts/archivo/Archivo-SemiBold.ttf",
      weight: "600",
    },
    {
      path: "../../public/fonts/archivo/Archivo-Bold.ttf",
      weight: "700",
    },
  ],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://davethadev.netlify.app"),
  title: "David Umanah | Frontend Engineer",
  description:
    "Frontend engineer in Lagos building web apps and websites in React, Next.js and TypeScript. Founder of Crestward.",
  openGraph: {
    title: "David Umanah | Frontend Engineer",
    description: "Frontend engineer building web apps and websites in React, Next.js and TypeScript.",
    type: "website",
    url: "https://davethadev.netlify.app",
  },
  twitter: { card: "summary_large_image", title: "David Umanah | Frontend Engineer" },
};

const themeScript = `try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${archivo.variable} antialiased`}>
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
