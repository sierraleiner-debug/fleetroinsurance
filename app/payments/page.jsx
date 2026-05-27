"use client";
import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PaymentsHero, PaymentsCheckout } from "@/components/payments";

export default function PaymentsPage() {
  return (
    <>
      <Header currentPage="payments" />
      <main>
        <PaymentsHero />
        <PaymentsCheckout />
      </main>
      <Footer />
    </>
  );
}
