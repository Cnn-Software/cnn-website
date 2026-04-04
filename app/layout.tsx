import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AppNavigation } from "./components/AppNavigation";
import { Footer } from "./components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "CNN Urban Villa - Premium Living, Smart Investment",
  description:
    "CNN Urban Villa offers a modern real estate experience with secure, well-planned estates, flexible payment options, and a future-ready resident platform designed for smart living.",
  keywords: [
    "CNN Urban Villa",
    "real estate",
    "estate development",
    "land for sale",
    "property investment",
    "smart living",
    "Nigeria real estate",
    "Awka estates",
    "luxury estates",
    "installment land payment",
  ],
  authors: [{ name: "Greyhound Smart Systems" }],
  creator: "CNN Developers",
  openGraph: {
    title: "CNN Urban Villa",
    description:
      "Experience premium estate living with modern infrastructure, secure environments, and a future-ready resident platform.",
    url: "https://cnn-urban-villa.vercel.app",
    siteName: "CNN Urban Villa",
    images: [
      {
        url: "https://cnn-urban-villa.vercel.app/hero-banner.png",
        width: 1200,
        height: 630,
        alt: "CNN Urban Villa estate overview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CNN Urban Villa",
    description:
      "Discover a smarter way to own property with CNN Urban Villa — secure, modern, and investment-ready estates.",
    images: ["https://cnn-urban-villa.vercel.app/hero-banner.png"],
    creator: "@CNNDevelopers",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={` ${poppins.variable} h-full antialiased`}>
      <body className={`min-h-full flex flex-col`}>
        <AppNavigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
