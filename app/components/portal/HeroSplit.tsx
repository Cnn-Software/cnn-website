import React from "react";
import BrandingFeatures from "./BrandingFeatures";
import AuthCard from "./AuthCard";
import TeaserSection from "./TeaserSection";
import PortalCta from "./PortalCta";

const HeroSplit = () => {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center min-h-[70vh]">
        <BrandingFeatures />
        <AuthCard />
      </div>
      <TeaserSection />
      <PortalCta/>
    </div>
  );
};

export default HeroSplit;
