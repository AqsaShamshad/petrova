import Footer from "@/components/Footer";
import DoctorsList from "@/components/homepage/DoctorList";
import Hero from "@/components/homepage/HeroSection";
import HowItWorks from "@/components/homepage/HowStarted";
import ProductsListing from "@/components/products/ProductListing";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <DoctorsList/>
      <ProductsListing />
      <Footer/>
    </main>
  );
}
