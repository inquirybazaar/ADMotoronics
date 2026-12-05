import Image from "next/image";
import Hero from "@/components/Landingpage/Hero";
import About from "@/components/Landingpage/About";
import Categories from "@/components/Landingpage/Categories";
import Countup from "@/components/Landingpage/Countup";
import Cta from "@/components/Landingpage/Cta";

import Whychoose from "@/components/Landingpage/Whychoose";

import Faq from "@/components/Landingpage/Faq";
import TestimonialSlider from "@/components/Landingpage/Testimonials";
import Formsection from "@/components/Landingpage/Formsection";
// import Popup from "@/components/Popup";
// import CityPage from "../components/City";

import Loactions from "@/components/Locations";
import ProductSection from "@/components/Landingpage/Product";
import IndustriesSection from "@/components/Landingpage/Industries";
import CategorySection from "@/components/Landingpage/CategorySection";
import HomeMotion from "@/components/Landingpage/HomeMotion";
import KeyFeaturesSection from "@/components/Landingpage/KeyFeaturesSection";

export default function Home() {
  return (
    <HomeMotion>
      {/* <Popup></Popup> */}
      <Hero />
      <Countup />

      <Formsection></Formsection>
      <ProductSection />
      <Cta></Cta>
      <KeyFeaturesSection/>
      <About />
      {/* <CategorySection/> */}
      <Categories />

      {/* <Pointer></Pointer>
      <Categories />
      
      <Whoweare />
      <Otherproduct></Otherproduct>
      <Dedicated></Dedicated>
      
      
      <Process></Process> */}
      <Whychoose />
      <IndustriesSection />

      <TestimonialSlider></TestimonialSlider>
      <Faq></Faq>
      {/* <Loactions />

      {/* <CityPage /> */}
    </HomeMotion>
  );
}
