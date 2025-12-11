import "./globals.css";
import Navbar from "@/components/Navbar";
import { Cart } from "@/components/Cart";
import { Poppins } from "next/font/google";

import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Food App",
  description: "Food Delivery Web App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-poppins  antialiased`}>
        <Navbar />
        <Cart />
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
