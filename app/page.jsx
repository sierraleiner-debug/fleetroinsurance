"use client";
import React, { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero, Compliance, Process, QuoteCTA } from "@/components/home";

export default function HomePage() {
  /* Cross-page anchor: when the user lands on / with #quote (or similar),
     wait a couple of frames for layout to settle, then smooth-scroll to it
     with an 88px offset to clear the sticky navbar. */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    const id = hash.slice(1);
    let raf1, raf2;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  return (
    <>
      <Header currentPage="home" />
      <main>
        <Hero />
        <Compliance />
        <Process />
        <QuoteCTA />
      </main>
      <Footer />
    </>
  );
}
