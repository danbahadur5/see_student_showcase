import React from 'react';
import { Grid3x3, Layout } from 'lucide-react';

export default function CSSFlexGridSection() {
  return (
    <section id="examples-section" className="py-24 bg-white" data-testid="css-flex-grid-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            Flexbox & Grid Layouts
          </h2>
          <p className="text-base text-[#52525B]" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Modern layout techniques for responsive designs
          </p>
        </div>

        {/* Flexbox */}
        <div className="mb-16" data-testid="flexbox-demo">
          <div className="flex items-center gap-3 mb-8">
            <Layout className="w-8 h-8 text-[#002FA7]" />
            <div>
              <h3 className="text-2xl font-bold text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
                Flexbox Layout
              </h3>
              <code className="text-sm font-mono text-[#52525B]">display: flex</code>
            </div>
          </div>

          <div className="space-y-8">
            {/* Flex Row */}
            <div className="bg-[#F4F4F5] p-6 rounded-lg border border-[#E4E4E7]">
              <p className="text-sm font-medium mb-4 text-[#52525B]">Horizontal (flex-direction: row)</p>
              <div className="flex gap-4" data-testid="flex-row-demo">
                <div className="flex-1 bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">Item 1</div>
                <div className="flex-1 bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">Item 2</div>
                <div className="flex-1 bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">Item 3</div>
              </div>
            </div>

            {/* Flex Column */}
            <div className="bg-[#F4F4F5] p-6 rounded-lg border border-[#E4E4E7]">
              <p className="text-sm font-medium mb-4 text-[#52525B]">Vertical (flex-direction: column)</p>
              <div className="flex flex-col gap-4 max-w-md" data-testid="flex-col-demo">
                <div className="bg-[#FF2A2A] text-white p-4 rounded-lg text-center font-medium">Item 1</div>
                <div className="bg-[#FF2A2A] text-white p-4 rounded-lg text-center font-medium">Item 2</div>
                <div className="bg-[#FF2A2A] text-white p-4 rounded-lg text-center font-medium">Item 3</div>
              </div>
            </div>

            {/* Flex Justify/Align */}
            <div className="bg-[#F4F4F5] p-6 rounded-lg border border-[#E4E4E7]">
              <p className="text-sm font-medium mb-4 text-[#52525B]">Justify & Align (space-between, center)</p>
              <div className="flex justify-between items-center gap-4" data-testid="flex-justify-demo">
                <div className="bg-[#002FA7] text-white px-8 py-4 rounded-lg font-medium">Start</div>
                <div className="bg-[#002FA7] text-white px-8 py-4 rounded-lg font-medium">Center</div>
                <div className="bg-[#002FA7] text-white px-8 py-4 rounded-lg font-medium">End</div>
              </div>
            </div>
          </div>
        </div>

        {/* CSS Grid */}
        <div data-testid="grid-demo">
          <div className="flex items-center gap-3 mb-8">
            <Grid3x3 className="w-8 h-8 text-[#002FA7]" />
            <div>
              <h3 className="text-2xl font-bold text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
                CSS Grid Layout
              </h3>
              <code className="text-sm font-mono text-[#52525B]">display: grid</code>
            </div>
          </div>

          <div className="space-y-8">
            {/* Basic Grid */}
            <div className="bg-[#F4F4F5] p-6 rounded-lg border border-[#E4E4E7]">
              <p className="text-sm font-medium mb-4 text-[#52525B]">3 Column Grid (grid-template-columns: repeat(3, 1fr))</p>
              <div className="grid grid-cols-3 gap-4" data-testid="grid-3col-demo">
                <div className="bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">1</div>
                <div className="bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">2</div>
                <div className="bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">3</div>
                <div className="bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">4</div>
                <div className="bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">5</div>
                <div className="bg-[#002FA7] text-white p-6 rounded-lg text-center font-medium">6</div>
              </div>
            </div>

            {/* Grid with Spans */}
            <div className="bg-[#F4F4F5] p-6 rounded-lg border border-[#E4E4E7]">
              <p className="text-sm font-medium mb-4 text-[#52525B]">Grid with Column Spans</p>
              <div className="grid grid-cols-4 gap-4" data-testid="grid-span-demo">
                <div className="col-span-4 bg-[#FF2A2A] text-white p-6 rounded-lg text-center font-medium">Header (col-span-4)</div>
                <div className="col-span-3 bg-[#002FA7] text-white p-12 rounded-lg text-center font-medium">Main (col-span-3)</div>
                <div className="col-span-1 bg-[#002FA7] text-white p-12 rounded-lg text-center font-medium">Side</div>
                <div className="col-span-4 bg-[#52525B] text-white p-6 rounded-lg text-center font-medium">Footer (col-span-4)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
