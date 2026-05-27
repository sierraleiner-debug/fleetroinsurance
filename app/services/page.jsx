"use client";
import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ServicesHero, ServicesCoi, ServicesPillars,
  ServicesInsurance, ServicesCompliance, ServicesCtaBanner,
} from "@/components/services";

export default function ServicesPage() {
  return (
    <>
      <Header currentPage="services" />
      <main>
        <ServicesHero />
        <ServicesCoi />
        <ServicesPillars />
        <ServicesInsurance />
        <ServicesCompliance />
        <ServicesCtaBanner />
      </main>
      <Footer />
    </>
  );
}
