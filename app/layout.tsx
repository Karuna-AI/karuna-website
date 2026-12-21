import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Karuna — Family Care on WhatsApp for Parents in India",
  description:
    "Karuna is a family care service on WhatsApp for elderly parents in India — medicine reminders, family alerts, and more. Set up by their son or daughter in minutes.",
  keywords: "elderly care, parents, WhatsApp, India, medicine reminders, family alerts, caregiver",
  openGraph: {
    title: "Karuna — Family Care on WhatsApp for Parents in India",
    description:
      "Karuna is a family care service on WhatsApp for elderly parents in India — medicine reminders, family alerts, and more.",
    url: "https://karunaapp.in",
    siteName: "Karuna",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
