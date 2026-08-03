import Navbar from "../../components/landing/Navbar";
import Hero from "../../components/landing/Hero";
import Trusted from "../../components/landing/Trusted";
import AIDemo from "../../components/landing/AIDemo";
import Stats from "../../components/landing/Stats";
import Features from "../../components/landing/Features";
//import HowItWorks from "../../components/landing/HowItWorks";
import Testimonials from "../../components/landing/Testimonials";
import Footer from "../../components/landing/Footer";

function Landing() {
  return (
    <>
      <Navbar />

      <Hero />

      <Trusted />

      <AIDemo />

      <Stats />

      <Features />

      {/* <HowItWorks /> */}

      <Testimonials />

      /<Footer />
    </>
  );
}

export default Landing;