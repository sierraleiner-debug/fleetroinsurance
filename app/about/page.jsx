"use client";
import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  AboutHero, AboutStory, AboutMissionVision, AboutValues, AboutCtaBanner,
} from "@/components/about";

export default function AboutPage() {
  return (
    <>
      <Header currentPage="about" />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutMissionVision />
        <AboutValues />
        <AboutCtaBanner />
      </main>
      <Footer />
    </>
  );
}
