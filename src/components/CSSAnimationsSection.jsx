import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function CSSAnimationsSection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-24 bg-[#F4F4F5]" data-testid="css-animations-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            Transforms, Transitions & Animations
          </h2>
          <p className="text-base text-[#52525B]" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Bring your designs to life with CSS animations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Transform */}
          <div className="bg-white p-8 rounded-lg border border-[#E4E4E7]" data-testid="transform-demo">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-[#002FA7]" />
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">transform</code>
            </div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              CSS Transform
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Scale, rotate, translate, and skew elements</p>
            
            <div className="bg-[#F4F4F5] p-8 rounded border border-[#E4E4E7] space-y-4">
              <div 
                className="w-20 h-20 bg-[#002FA7] rounded-lg mx-auto hover:scale-125 transition-transform cursor-pointer"
                data-testid="transform-scale"
              >
                <div className="text-white text-xs p-2 text-center">Hover me<br/>(scale)</div>
              </div>
              <div 
                className="w-20 h-20 bg-[#FF2A2A] rounded-lg mx-auto hover:rotate-45 transition-transform cursor-pointer"
                data-testid="transform-rotate"
              >
                <div className="text-white text-xs p-2 text-center">Hover me<br/>(rotate)</div>
              </div>
            </div>
          </div>

          {/* Transition */}
          <div className="bg-white p-8 rounded-lg border border-[#E4E4E7]" data-testid="transition-demo">
            <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">transition</code>
            <h3 className="text-xl font-bold my-4" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              CSS Transition
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Smooth property changes over time</p>
            
            <div className="bg-[#F4F4F5] p-8 rounded border border-[#E4E4E7]">
              <button 
                className="w-full px-6 py-3 bg-[#002FA7] text-white font-medium rounded-lg hover:bg-[#FF2A2A] transition-colors duration-300"
                data-testid="transition-button"
              >
                Hover for Color Change
              </button>
              <div className="mt-4">
                <div 
                  className="h-2 bg-[#002FA7] rounded-full transition-all duration-500 hover:w-full" 
                  style={{ width: '50%' }}
                  data-testid="transition-bar"
                ></div>
                <p className="text-xs text-[#52525B] mt-2">Hover to expand</p>
              </div>
            </div>
          </div>

          {/* Keyframe Animation */}
          <div className="bg-white p-8 rounded-lg border border-[#E4E4E7]" data-testid="keyframe-demo">
            <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">@keyframes</code>
            <h3 className="text-xl font-bold my-4" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Keyframe Animations
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Complex multi-step animations</p>
            
            <div className="bg-[#F4F4F5] p-8 rounded border border-[#E4E4E7]">
              <style>{`
                @keyframes bounce {
                  0%, 100% { transform: translateY(0); }
                  50% { transform: translateY(-20px); }
                }
                @keyframes pulse {
                  0%, 100% { opacity: 1; scale: 1; }
                  50% { opacity: 0.5; scale: 1.05; }
                }
                @keyframes spin {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                .bounce-animation { animation: bounce 1s ease-in-out infinite; }
                .pulse-animation { animation: pulse 2s ease-in-out infinite; }
                .spin-animation { animation: spin 3s linear infinite; }
              `}</style>
              
              <div className="flex gap-4 justify-center">
                <div 
                  className="w-16 h-16 bg-[#002FA7] rounded-lg bounce-animation flex items-center justify-center"
                  data-testid="bounce-animation"
                >
                  <span className="text-white text-xs">Bounce</span>
                </div>
                <div 
                  className="w-16 h-16 bg-[#FF2A2A] rounded-full pulse-animation flex items-center justify-center"
                  data-testid="pulse-animation"
                >
                  <span className="text-white text-xs">Pulse</span>
                </div>
                <div 
                  className="w-16 h-16 border-4 border-[#002FA7] border-t-[#FF2A2A] rounded-full spin-animation"
                  data-testid="spin-animation"
                >
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Combined Animation Example */}
        <div className="mt-12 bg-white p-12 rounded-lg border border-[#E4E4E7]" data-testid="combined-animation">
          <h3 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
            Combined Effects
          </h3>
          <div className="flex flex-wrap gap-6 justify-center">
            <button className="group relative px-8 py-4 bg-[#002FA7] text-white font-medium rounded-lg overflow-hidden transition-all hover:scale-105 hover:shadow-2xl" data-testid="advanced-button-1">
              <span className="relative z-10">Hover Me</span>
              <div className="absolute inset-0 bg-[#FF2A2A] transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>

            <button className="px-8 py-4 border-2 border-[#002FA7] text-[#002FA7] font-medium rounded-lg hover:bg-[#002FA7] hover:text-white hover:border-transparent transition-all duration-300 hover:shadow-lg" data-testid="advanced-button-2">
              Animated Border
            </button>

            <button className="px-8 py-4 bg-gradient-to-r from-[#002FA7] to-[#FF2A2A] text-white font-medium rounded-lg hover:from-[#FF2A2A] hover:to-[#002FA7] transition-all duration-500 hover:shadow-xl" data-testid="advanced-button-3">
              Gradient Shift
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
