import React from "react";
import { ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-white"
      data-testid="hero-section"
    >
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="text-xs uppercase tracking-widest font-mono text-[#FF2A2A] bg-[#FF2A2A]/10 px-4 py-2 rounded-full">
                LEARN WEB DEVELOPMENT
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0A0A0A] tracking-tighter leading-tight"
              style={{ fontFamily: "Cabinet Grotesk, sans-serif" }}
              data-testid="hero-title"
            >
              Master HTML & CSS from the Ground Up
            </h1>

            <p
              className="text-base md:text-lg text-[#52525B] leading-relaxed"
              style={{ fontFamily: "Work Sans, sans-serif" }}
            >
              Comprehensive guide covering everything from basic tags to
              advanced responsive layouts. Learn with interactive examples and
              real-world applications.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                className="px-8 py-4 bg-[#002FA7] text-white font-medium rounded-lg hover:bg-[#00227A] transition-all hover:shadow-lg group"
                data-testid="hero-primary-cta"
              >
                <span className="flex items-center justify-center gap-2">
                  Get Started
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button
                className="px-8 py-4 border border-[#E4E4E7] text-[#0A0A0A] font-medium rounded-lg hover:border-[#002FA7] hover:bg-[#F4F4F5] transition-all"
                data-testid="hero-secondary-cta"
              >
                View Examples
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-[#E4E4E7]">
              <div>
                <div
                  className="text-3xl font-bold text-[#002FA7]"
                  style={{ fontFamily: "Cabinet Grotesk, sans-serif" }}
                >
                  20+
                </div>
                <div className="text-sm text-[#52525B]">Topics Covered</div>
              </div>
              <div>
                <div
                  className="text-3xl font-bold text-[#002FA7]"
                  style={{ fontFamily: "Cabinet Grotesk, sans-serif" }}
                >
                  50+
                </div>
                <div className="text-sm text-[#52525B]">Code Examples</div>
              </div>
              <div>
                <div
                  className="text-3xl font-bold text-[#002FA7]"
                  style={{ fontFamily: "Cabinet Grotesk, sans-serif" }}
                >
                  100%
                </div>
                <div className="text-sm text-[#52525B]">Free Access</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#E4E4E7] shadow-2xl">
              <img
                src="https://static.prod-images.emergentagent.com/jobs/23965485-3b6b-4afa-a33a-94757f70abf0/images/0401fab01596285452e63cd61741f7bb0075635f23057c24f44182aa00931321.png"
                alt="HTML CSS Abstract"
                className="w-full h-auto"
                data-testid="hero-image"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#FF2A2A] rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#002FA7] rounded-full blur-3xl opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
