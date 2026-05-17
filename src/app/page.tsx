import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Strengths from "@/components/Strengths";
import Faculty from "@/components/Faculty";
import Gallery from "@/components/Gallery";
import SalientFeatures from "@/components/SalientFeatures";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FloatingApply from "@/components/FloatingApply";
import ScrollReveal from "@/components/ScrollReveal";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <About />
        <Programs />
        <Strengths />
        <Faculty />
        <Gallery />
        <SalientFeatures />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <FloatingApply />
      <ScrollReveal />
      <SmoothScroll />
    </>
  );
}
