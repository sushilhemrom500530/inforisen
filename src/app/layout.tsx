import type { Metadata } from "next";
import { Baloo_2, Geist, Geist_Mono, Poppins } from "next/font/google";
import Footer from "../components/footer";
import { motionBootScript, themeBootScript } from "../components/motion/reveal";
import ScrollReveal from "../components/motion/scroll-reveal";
import Navbar from "../components/navbar";
import "../styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Inforisen — Cheapest SMM Panel for Followers, Likes & Views",
    template: "%s | Inforisen",
  },
  description:
    "4,562+ automated social media services across 12 platforms from $0.01 per 1K. Pay with bKash, Nagad, Rocket or card. Orders start in about a minute.",
  applicationName: "Inforisen",
  keywords: [
    "SMM panel",
    "cheapest SMM panel",
    "SMM reseller panel",
    "Instagram followers",
    "TikTok views",
    "YouTube subscribers",
    "bKash SMM panel",
  ],
  openGraph: {
    type: "website",
    siteName: "Inforisen",
    title: "Inforisen — Cheapest SMM Panel for Followers, Likes & Views",
    description:
      "Automated social media services from $0.01 per 1K. Orders start in about a minute.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${baloo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved theme and data-motion before first paint so nothing flashes */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
