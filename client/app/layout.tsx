import type { Metadata } from "next";
import { DM_Serif_Display, Inter, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PrivacyBanner from "./components/PrivacyBanner";
import { AccountProvider } from "./account/AccountContext";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const redHatMono = Red_Hat_Mono({
  weight: "500",
  subsets: ["latin"],
  variable: "--font-red-hat-mono",
});

export const metadata: Metadata = {
  title: "Yoga Studio | Renew Yoga | Salem, MA 01970",
  description:
    "Hot power vinyasa, pilates, restorative and yin yoga in Vinnin Square, Salem, MA.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${inter.variable} ${redHatMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col">
        <AccountProvider>
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
          <PrivacyBanner />
        </AccountProvider>
      </body>
    </html>
  );
}
