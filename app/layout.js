import { Roboto, Poppins } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";

import Whatsapp from "@/components/Whatsapp";

// Roboto
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

// Poppins
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata = {
  title: "Electric Motor Manufacturer in India | AD Motoronics",
  description:
    "AD Motoronics is an electric motor manufacturer in India offering reliable IE2, IE3, aluminium and cast iron three phase motors for industrial applications.",
  alternates: {
    canonical: "https://admotoronics.com",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://admotoronics.com/#website",
              url: "https://admotoronics.com/",
              name: "AD Motoronics",
              publisher: {
                "@id": "https://admotoronics.com/#organization",
              },
              inLanguage: "en-IN",
            }),
          }}
        />
      </head>

      <body className={`${roboto.variable} ${poppins.variable} antialiased`}>
        <Whatsapp />
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
