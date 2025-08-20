import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// componants ========
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Skornta",
  description: "Store website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}>
          <div className="min-h-screen pt-5  mx-5 md:mx-10 lg:mx-15 xl:mx-20">
            <Navbar/>
            <div className="min-h-screen">
              {children}
            </div>
            <Footer/>
          </div>
      </body>
    </html>
  );
}
