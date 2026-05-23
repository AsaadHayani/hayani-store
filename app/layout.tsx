import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AppWrapper } from "@/app/exports";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Hayani Store",
  description: "My Store - Using Mern Stack By Asaad Hayani",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.svg" />
      </head>
      <body
        className={`selection:bg-purple-600 selection:text-white bg-white dark:bg-slate-900 ${nunito.className} antialiased`}
        cz-shortcut-listen="true"
      >
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
