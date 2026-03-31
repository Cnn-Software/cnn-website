"use client"
import HeroSplit from "@/app/components/portal/HeroSplit";
import React from "react";

const page = () => {
  return (
    <div
      className="w-full min-h-screen relative overflow-hidden"
      style={{
        backgroundColor: "#0d0d0d",
      }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[180px]"
          style={{
            backgroundColor: "rgba(255, 121, 10, 0.06)",
          }}
        />
        <div
          className="absolute bottom-[-15%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[150px]"
          style={{
            backgroundColor: "rgba(255, 121, 10, 0.04)",
          }}
        />
        <div
          className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full blur-[120px]"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.02)",
          }}
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />


       <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32 lg:pt-40 pb-24">
        <HeroSplit/>
      </div>
    </div>
  );
};

export default page;
