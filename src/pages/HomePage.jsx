import React, { useState } from "react";
import Marquee from "react-fast-marquee";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import HTMLTagsSection from "@/components/HTMLTagsSection";
import HTMLLinksImagesSection from "@/components/HTMLLinksImagesSection";
import HTMLTablesListsSection from "@/components/HTMLTablesListsSection";
import HTMLFormsSection from "@/components/HTMLFormsSection";
import CSSTypesSection from "@/components/CSSTypesSection";
import CSSBoxModelSection from "@/components/CSSBoxModelSection";
import CSSFlexGridSection from "@/components/CSSFlexGridSection";
import CSSAnimationsSection from "@/components/CSSAnimationsSection";
import CSSResponsiveSection from "@/components/CSSResponsiveSection";
import FooterSection from "@/components/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Marquee Announcement Bar */}
      <div
        className="bg-[#F4F4F5] border-b border-black/10"
        data-testid="announcement-bar"
      >
        <Marquee speed={30} gradient={false}>
          <span className="mx-8 text-xs uppercase tracking-widest font-mono text-[#52525B]">
            🎓 MASTER HTML & CSS FUNDAMENTALS
          </span>
          <span className="mx-8 text-xs uppercase tracking-widest font-mono text-[#52525B]">
            📚 COMPREHENSIVE LEARNING GUIDE
          </span>
          <span className="mx-8 text-xs uppercase tracking-widest font-mono text-[#52525B]">
            💻 INTERACTIVE CODE EXAMPLES
          </span>
          <span className="mx-8 text-xs uppercase tracking-widest font-mono text-[#52525B]">
            🚀 BUILD MODERN WEBSITES
          </span>
          <span className="mx-8 text-xs uppercase tracking-widest font-mono text-[#52525B]">
            ✨ RESPONSIVE DESIGN PATTERNS
          </span>
        </Marquee>
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* HTML Sections */}
      <HTMLTagsSection />
      <HTMLLinksImagesSection />
      <HTMLTablesListsSection />
      <HTMLFormsSection />

      {/* CSS Sections */}
      <CSSTypesSection />
      <CSSBoxModelSection />
      <CSSFlexGridSection />
      <CSSAnimationsSection />
      <CSSResponsiveSection />

      {/* Footer */}
      <FooterSection />
    </div>
  );
}
