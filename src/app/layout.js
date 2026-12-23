import localFont from "next/font/local";
import Script from "next/script";
import { EMAIL, PHONE } from "@/config/contact";
import { GTM_ID, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/config/site";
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

const shareImage = {
  url: "/assets/banner.png",
  width: 1774,
  height: 887,
  alt: "Nohar Cosmetics - Wellness Anytime, Anywhere",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Nohar Cosmetics",
    "wellness products",
    "health products Nashik",
    "personal care products",
    "ayurvedic products",
    "order on WhatsApp",
    "Nashik",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [shareImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/noharnewlogo.png`,
  image: `${SITE_URL}${shareImage.url}`,
  description: SITE_DESCRIPTION,
  telephone: PHONE.replace(/\s+/g, ""),
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kanchwala Tower, Kathe Lane, Dwarka",
    addressLocality: "Nashik",
    addressRegion: "Maharashtra",
    postalCode: "422011",
    addressCountry: "IN",
  },
  areaServed: "IN",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${openSans.variable}`} data-scroll-behavior="smooth">
      <body>
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
