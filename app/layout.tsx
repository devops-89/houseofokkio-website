import type { Metadata } from "next";
import "./globals.css";
import ThemeRegistry from "@/components/ThemeRegistry";
import { CartProvider } from "@/store/CartContext";
import { silka, n27 } from "@/utils/font";

export const metadata: Metadata = {
  title: "House of Okkio — Luxury 3D Eyewear Experience",
  description:
    "See the world differently. Explore House of Okkio's architectural eyewear silhouettes in interactive 3D.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${silka.variable} ${n27.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body style={{ backgroundColor: "#F4F1EA", color: "#111111" }}>
        <ThemeRegistry>
          <CartProvider>{children}</CartProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
