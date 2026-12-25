import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import HomeTitle from "@/components/HomeTitle";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HomeTitle />
      <Hero />
      <Products />
      <Services />
      <About />
      <Contact />
    </>
  );
}
