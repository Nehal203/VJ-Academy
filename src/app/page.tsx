import Aboutus from "@/components/Aboutus";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Courses from "@/components/Courses";
import Footer from "@/components/Footer";
import HomeSection from "@/components/HomeSection";
import InternationalSection from "@/components/InternationalSection";
import Navbar from "@/components/Navbar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import WhyChooseUs from "@/components/WhyChooseUs";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <ScrollToTopButton/>
      <Navbar />
      <HomeSection />
      <InternationalSection />
      <WhyChooseUs />
      <Aboutus />
      <Courses />
      <Contact/>
      <Footer />
      {/* <Blog/> */}
    </>
  );
}
