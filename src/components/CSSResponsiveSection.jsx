import React from 'react';
import { Smartphone, Tablet, Monitor } from 'lucide-react';

export default function CSSResponsiveSection() {
  return (
    <section className="py-24 bg-white" data-testid="css-responsive-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            Responsive Design
          </h2>
          <p className="text-base text-[#52525B]" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Media queries and breakpoints for all devices
          </p>
        </div>

        {/* Media Queries Explanation */}
        <div className="mb-16 bg-[#F4F4F5] p-12 rounded-lg border border-[#E4E4E7]" data-testid="media-queries-info">
          <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
            CSS Media Queries
          </h3>
          <p className="text-base text-[#52525B] mb-8">
            Media queries allow you to apply CSS styles based on device characteristics like screen width, height, and orientation.
          </p>
          
          <div className="bg-[#0A0A0A] p-6 rounded-lg mb-6">
            <code className="text-sm font-mono text-[#E4E4E7]">
              {`/* Mobile First Approach */
.container { width: 100%; }

/* Tablet */
@media (min-width: 768px) {
  .container { width: 750px; }
}

/* Desktop */
@media (min-width: 1024px) {
  .container { width: 1000px; }
}`}
            </code>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-[#E4E4E7]" data-testid="breakpoint-mobile">
              <Smartphone className="w-8 h-8 text-[#002FA7] mb-3" />
              <h4 className="font-bold mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Mobile</h4>
              <code className="text-xs font-mono text-[#52525B]">max-width: 767px</code>
              <p className="text-xs text-[#52525B] mt-2">Default styles</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-[#E4E4E7]" data-testid="breakpoint-tablet">
              <Tablet className="w-8 h-8 text-[#002FA7] mb-3" />
              <h4 className="font-bold mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Tablet</h4>
              <code className="text-xs font-mono text-[#52525B]">min-width: 768px</code>
              <p className="text-xs text-[#52525B] mt-2">@media query</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-[#E4E4E7]" data-testid="breakpoint-desktop">
              <Monitor className="w-8 h-8 text-[#002FA7] mb-3" />
              <h4 className="font-bold mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Desktop</h4>
              <code className="text-xs font-mono text-[#52525B]">min-width: 1024px</code>
              <p className="text-xs text-[#52525B] mt-2">@media query</p>
            </div>
          </div>
        </div>

        {/* Live Responsive Demo */}
        <div className="bg-[#F4F4F5] p-12 rounded-lg border border-[#E4E4E7]" data-testid="responsive-demo">
          <h3 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
            Responsive Layout Demo
          </h3>
          <p className="text-sm text-[#52525B] text-center mb-8">
            Resize your browser window to see the layout adapt
          </p>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="responsive-grid">
            <div className="bg-[#002FA7] text-white p-8 rounded-lg text-center">
              <div className="text-2xl font-bold mb-2">1</div>
              <div className="text-xs">Full width on mobile</div>
              <div className="text-xs">Half on tablet</div>
              <div className="text-xs">Quarter on desktop</div>
            </div>
            <div className="bg-[#002FA7] text-white p-8 rounded-lg text-center">
              <div className="text-2xl font-bold mb-2">2</div>
              <div className="text-xs">Responsive</div>
              <div className="text-xs">Grid</div>
              <div className="text-xs">Layout</div>
            </div>
            <div className="bg-[#002FA7] text-white p-8 rounded-lg text-center">
              <div className="text-2xl font-bold mb-2">3</div>
              <div className="text-xs">Adapts to</div>
              <div className="text-xs">Screen</div>
              <div className="text-xs">Size</div>
            </div>
            <div className="bg-[#002FA7] text-white p-8 rounded-lg text-center">
              <div className="text-2xl font-bold mb-2">4</div>
              <div className="text-xs">Try</div>
              <div className="text-xs">Resizing</div>
              <div className="text-xs">Window!</div>
            </div>
          </div>

          {/* Responsive Text */}
          <div className="mt-12 bg-white p-8 rounded-lg border border-[#E4E4E7]">
            <h4 
              className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-[#0A0A0A]"
              style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
              data-testid="responsive-heading"
            >
              Responsive Typography
            </h4>
            <p className="text-sm md:text-base lg:text-lg text-[#52525B]" data-testid="responsive-text">
              This text size changes based on screen width using responsive classes. 
              Small on mobile, medium on tablet, and large on desktop.
            </p>
          </div>
        </div>

        {/* Common Breakpoints */}
        <div className="mt-12 bg-white p-8 rounded-lg border border-[#E4E4E7]">
          <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
            Common Tailwind Breakpoints
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-[#F4F4F5] rounded" data-testid="breakpoint-sm">
              <code className="text-sm font-mono text-[#002FA7] min-w-[100px]">sm:</code>
              <span className="text-sm text-[#52525B]">640px and above (Small devices)</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#F4F4F5] rounded" data-testid="breakpoint-md">
              <code className="text-sm font-mono text-[#002FA7] min-w-[100px]">md:</code>
              <span className="text-sm text-[#52525B]">768px and above (Medium devices)</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#F4F4F5] rounded" data-testid="breakpoint-lg">
              <code className="text-sm font-mono text-[#002FA7] min-w-[100px]">lg:</code>
              <span className="text-sm text-[#52525B]">1024px and above (Large devices)</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#F4F4F5] rounded" data-testid="breakpoint-xl">
              <code className="text-sm font-mono text-[#002FA7] min-w-[100px]">xl:</code>
              <span className="text-sm text-[#52525B]">1280px and above (Extra large devices)</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#F4F4F5] rounded" data-testid="breakpoint-2xl">
              <code className="text-sm font-mono text-[#002FA7] min-w-[100px]">2xl:</code>
              <span className="text-sm text-[#52525B]">1536px and above (2X Extra large devices)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
