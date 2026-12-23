import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./studio.css";

const geist = Geist({ subsets: ["latin"], variable: "--geist" });
const title = "Nick Martin-Kruck | Product engineering and AI systems";
const description =
  "I design and build software products, from first prototypes to live systems. I work remotely with teams in London and around the world.";
const url = "https://www.tenasta.com/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    locale: "en_GB",
    siteName: "Tenasta Ltd",
    images: [
      { url: new URL("images/avatar.jpg", url), alt: "Nick Martin-Kruck" },
    ],
  },
  icons: {
    icon: "/images/tenasta-monogram.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" data-theme="dark" className={geist.variable}>
      <body>
        {children}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
        )}
      </body>
    </html>
  );
}
