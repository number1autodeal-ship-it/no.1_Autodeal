import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const primaryFont = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "No. 1 Auto Deal | Power. Performance. Reliability.",
  description:
    "No. 1 Auto Deal is a modern pickup truck dealership focused on power, performance, and reliability. Explore premium pickups with a clean, professional experience.",
  metadataBase: new URL("https://no-one-auto-deal.vercel.app"),
  openGraph: {
    title: "No. 1 Auto Deal | Power. Performance. Reliability.",
    description:
      "Discover premium pickup trucks with a modern, trusted dealership experience at No. 1 Auto Deal.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={primaryFont.variable}>
      <body className="bg-brand-dark text-white antialiased">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

