"use client";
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
      <Testimonials />
    </div>
  );
};

export default page;
