"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Workshop from "@/components/Workshop";
import About from "@/components/About";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <main className="overflow-x-hidden">
      <Nav scrolled={scrolled} />
      <Hero />
      <Services />
      <Portfolio />
      <Workshop />
      <About />
      <Process />
      <CTA />
      <Footer />
    </main>
  );
}
