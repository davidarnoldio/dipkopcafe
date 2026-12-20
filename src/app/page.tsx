import type { Metadata, Viewport } from "next";
import { DipkopBotanicalLanding } from "@/components/DipkopBotanicalLanding";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#172820",
};

export const metadata: Metadata = {
  title: "DIPKOP Coffee & Matcha — Coffee, Matcha & Moments",
  description:
    "DIPKOP Coffee & Matcha: a calm, green corner for coffee, matcha and signature drinks. See the menu, the gallery and how to find us.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "DIPKOP Coffee & Matcha — Coffee, Matcha & Moments",
    description:
      "DIPKOP Coffee & Matcha: a calm, green corner for coffee, matcha and signature drinks. See the menu, the gallery and how to find us.",
    type: "website",
  },
};

export default function HomePage() {
  return <DipkopBotanicalLanding />;
}
