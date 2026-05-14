import "./globals.css";

import CustomCursor from "@/components/common/custom-cursor";
import SmoothScroll from "@/components/common/smooth-scroll";
import ScrollProgress from "@/components/common/scroll-progress";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Particles from "@/components/3d/particles";
import FloatingOrbs from "@/components/3d/floating-orbs";
import GridBackground from "@/components/3d/grid-background";
import MouseGlow from "@/components/3d/mouse-glow";
import ParallaxBackground from "@/components/3d/parallax-background";
import Providers from "@/components/common/providers";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "Abishan Mainali",
  description: "Creative Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#050816] text-white">
        <GridBackground />

        <ParallaxBackground />

        <Particles />

        <FloatingOrbs />

        <MouseGlow />

        <CustomCursor />

        <SmoothScroll />

        <ScrollProgress />

        <Navbar />

        <Providers>{children}</Providers>

        <Footer />

        <Analytics />
      </body>
    </html>
  );
}
