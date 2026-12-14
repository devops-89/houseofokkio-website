import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/components/ThemeRegistry";
import { CartProvider } from "@/store/CartContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "House of Okkio — Luxury 3D Eyewear Experience",
  description:
    "See the world differently. Explore House of Okkio's architectural eyewear silhouettes in interactive 3D.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body style={{ backgroundColor: "#070707", color: "#F4F1EA" }}>
        <ThemeRegistry>
          <CartProvider>{children}</CartProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
