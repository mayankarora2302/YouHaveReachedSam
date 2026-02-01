import type { Metadata } from "next";
import "./globals.css";
import LoginGate from "@/components/LoginGate";
import FilmGrain from "@/components/effects/FilmGrain";
import SignalStrengthNav from "@/components/SignalStrengthNav";
import OurSongPlayer from "@/components/OurSongPlayer";

export const metadata: Metadata = {
  title: "The Connection - A Valentine's Journey",
  description: "A nostalgic, lo-fi journey through love and memory, Feb 7-14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="film-grain">
        <LoginGate>
          <FilmGrain />
          <SignalStrengthNav />
          <OurSongPlayer />
          <main className="pt-32 pb-16 min-h-screen">
            {children}
          </main>
        </LoginGate>
      </body>
    </html>
  );
}
