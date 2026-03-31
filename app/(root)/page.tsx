"use client"
import AboutTheDevelopers from "../components/home/AboutTheDevelopers";
import CnnOverview from "../components/home/CnnOverview";
import DevelopmentProgress from "../components/home/DevelopmentProgress";
import EstateFeatures from "../components/home/EstateFeatures";
import EstateOverview from "../components/home/EstateOverview";
import HeroSection from "../components/home/HeroSection";
import LocationIntelligence from "../components/home/LocationIntelligence";
import MasterPlan from "../components/home/MasterPlan";
import SiteInspectionCta from "../components/home/SiteInspectionCta";
import TakeAction from "../components/home/TakeAction";
import UrbanShowcase from "../components/home/UrbanShowcase";

export default function Page() {
  return (
    <div className=" min-w-[320px]">
      <HeroSection />
      <EstateOverview/>
      <EstateFeatures/>
      <CnnOverview/>
      <MasterPlan/>
      <DevelopmentProgress/>
      <SiteInspectionCta/>
      <LocationIntelligence/>
      <UrbanShowcase/>
      <AboutTheDevelopers/>
      <TakeAction/>
    </div>
  );
}
