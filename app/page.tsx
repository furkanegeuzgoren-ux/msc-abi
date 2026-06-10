"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyMe from "@/components/WhyMe";
import Transformations from "@/components/Transformations";
import Packages from "@/components/Packages";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const LoadingScreen = dynamic(() => import("@/components/LoadingScreen"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), { ssr: false });

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <div className="noise-overlay" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <WhyMe />
        <Transformations />
        <Packages />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
