import Featured from "@/components/Featured";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Service from "@/components/Service";
import Status from "@/components/Status";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";
import React from "react";

const page = () => {
  return (
    <div className="bg-[#FAFAFA] text-gray-900">
      <Navbar />
      <Hero />
      <Status />
      <Service />
      <WhyChoose />
      <Featured />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default page;
