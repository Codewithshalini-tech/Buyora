import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Buyora",
  description: "Modern Ecommerce Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#F9FAFB] text-black">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}