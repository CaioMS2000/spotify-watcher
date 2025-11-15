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
  title: "Spotify watcher",
  description: "Watch current music playing on spotify",
  icons: {
    icon: "/musica.png",
  },
  themeColor: '#191414',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-spotify-black">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-spotify-black`}
      >
        {children}
      </body>
    </html>
  );
}
