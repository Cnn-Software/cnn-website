"use client";
import Credibility from "../../components/about/Credibility";
import AboutTheDevelopers from "../../components/estate/AboutTheDevelopers";
import CnnOverview from "../../components/estate/CnnOverview";
import DevelopmentProgress from "../../components/estate/DevelopmentProgress";
import EstateFeatures from "../../components/estate/EstateFeatures";
import EstateOverview from "../../components/estate/EstateOverview";
import HeroSection from "../../components/estate/HeroSection";
import LocationIntelligence from "../../components/estate/LocationIntelligence";
import MasterPlan from "../../components/estate/MasterPlan";
import PartnersSection from "../../components/estate/PartnerSection";
import SiteInspectionCta from "../../components/estate/SiteInspectionCta";
import TakeAction from "../../components/estate/TakeAction";
import UrbanShowcase from "../../components/estate/UrbanShowcase";

export default function Page() {
  return (
    <div className=" min-w-[320px]">
      <HeroSection />
      <EstateOverview />
      <MasterPlan />
      <Credibility />
      <EstateFeatures />
      {/* <CnnOverview /> */}
      <DevelopmentProgress />
      {/* <SiteInspectionCta /> */}
      <LocationIntelligence />
      <UrbanShowcase />
      {/* <AboutTheDevelopers /> */}
      <PartnersSection />
      <TakeAction />
    </div>
  );
}
