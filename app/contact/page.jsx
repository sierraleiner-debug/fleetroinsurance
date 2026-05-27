"use client";
import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ContactHero, ContactFormPanel, ContactFeatures, ContactBanner,
} from "@/components/contact";

export default function ContactPage() {
  return (
    <>
      <Header currentPage="contact" />
      <main>
        <ContactHero />
        <ContactFormPanel />
        <ContactFeatures />
        <ContactBanner />
      </main>
      <Footer />
    </>
  );
}
