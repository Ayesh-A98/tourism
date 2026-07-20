import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
import Footer from "./footer";
import { LanguageProvider } from "./LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Great Master Tourism",
  description: "Your trusted partner for tourism and business services",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8fafc]">
        <LanguageProvider>
          {/* 1. Global Navbar: Shows at the top of every page */}
          <Navbar />

          {/* 2. Main content: Renders the active page (Home or About) */}
          <main className="flex-grow">
            {children}
          </main>

          {/* 3. Global Footer: Shows at the bottom of every page */}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}