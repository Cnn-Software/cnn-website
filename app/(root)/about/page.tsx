"use client";
import AboutGallery from "@/app/components/about/AboutGallery";
import CoreValues from "@/app/components/about/CoreValues";
import Credibility from "@/app/components/about/Credibility";
import CtaSection from "@/app/components/about/CtaSection";
import Hero from "@/app/components/about/Hero";
import StorySection from "@/app/components/about/StorySection";
import TeamSection from "@/app/components/about/TeamSection";

export default function page() {
  return (
    <div className="w-full min-h-screen bg-[#141414] text-[#f0f0f0]">
      <Hero />
      <StorySection />
      <CoreValues />
      <TeamSection />
      <AboutGallery/>
      {/* <Credibility /> */}
      <CtaSection />
    </div>
  );
}
