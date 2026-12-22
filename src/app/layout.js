import localFont from "next/font/local";
import "./globals.css";

const openSans = localFont({
  src: [
    { path: "../../public/assets/fonts/OpenSans-Light.ttf", weight: "300", style: "normal" },
    { path: "../../public/assets/fonts/OpenSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/assets/fonts/OpenSans-Medium.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nohar.co.in"),
  title: "Nohar Cosmetics | Wellness Anytime, Anywhere",
  description:
    "Explore wellness products from Nohar Cosmetics, Nashik, and order directly on WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${openSans.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
