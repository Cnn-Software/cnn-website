"use client";
import AboutTheDevelopers from "../components/estate/AboutTheDevelopers";
import { CnnAdvantage } from "../components/home/CnnAdvantage";
import { EstateShowcase } from "../components/home/EstateShowcase";
import { Hero } from "../components/home/Hero";

import { Testimonials } from "../components/home/Testimonials";
import { TheProcess } from "../components/home/TheProcess";


const page = () => {
  return (
    <div className=" min-w-[320px]">
      <Hero />
      <EstateShowcase />
      <CnnAdvantage />
      <TheProcess />
      <AboutTheDevelopers />
      <Testimonials />
    </div>
  );
};

export default page;
