import React from 'react';
import { Box } from 'lucide-react';

export default function CSSBoxModelSection() {
  return (
    <section className="py-24 bg-[#F4F4F5]" data-testid="css-box-model-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            CSS Box Model & Cards
          </h2>
          <p className="text-base text-[#52525B]" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Understanding spacing, borders, and card design
          </p>
        </div>

        {/* Box Model Visualization */}
        <div className="mb-16 bg-white p-12 rounded-lg border border-[#E4E4E7]" data-testid="box-model-demo">
          <div className="flex items-start gap-3 mb-8">
            <Box className="w-8 h-8 text-[#002FA7]" />
            <div>
              <h3 className="text-2xl font-bold text-[#0A0A0A] mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
                The Box Model
              </h3>
              <p className="text-sm text-[#52525B]">Every element is a box with content, padding, border, and margin</p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="inline-block">
              {/* Margin */}
              <div className="bg-orange-100 p-8 border-4 border-dashed border-orange-300 rounded-lg">
                <div className="text-center text-xs font-mono text-orange-600 mb-2">MARGIN</div>
                {/* Border */}
                <div className="bg-yellow-100 p-8 border-4 border-yellow-400 rounded-lg">
                  <div className="text-center text-xs font-mono text-yellow-700 mb-2">BORDER</div>
                  {/* Padding */}
                  <div className="bg-green-100 p-8 border-4 border-dashed border-green-400 rounded-lg">
                    <div className="text-center text-xs font-mono text-green-700 mb-2">PADDING</div>
                    {/* Content */}
                    <div className="bg-[#002FA7] p-8 rounded-lg">
                      <div className="text-center text-sm font-bold text-white">CONTENT</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-orange-50 rounded border border-orange-200">
              <code className="text-xs font-mono text-orange-600">margin: 20px</code>
              <p className="text-xs text-[#52525B] mt-1">Space outside</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded border border-yellow-200">
              <code className="text-xs font-mono text-yellow-700">border: 2px solid</code>
              <p className="text-xs text-[#52525B] mt-1">Element border</p>
            </div>
            <div className="p-4 bg-green-50 rounded border border-green-200">
              <code className="text-xs font-mono text-green-700">padding: 16px</code>
              <p className="text-xs text-[#52525B] mt-1">Space inside</p>
            </div>
            <div className="p-4 bg-blue-50 rounded border border-blue-200">
              <code className="text-xs font-mono text-blue-700">width & height</code>
              <p className="text-xs text-[#52525B] mt-1">Content area</p>
            </div>
          </div>
        </div>

        {/* Card Designs */}
        <div>
          <h3 className="text-2xl font-bold text-[#0A0A0A] mb-8 text-center" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
            Card Design Examples
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 - Simple */}
            <div className="bg-white p-8 rounded-lg border border-[#E4E4E7] hover:shadow-xl transition-shadow" data-testid="card-simple">
              <div className="w-12 h-12 bg-[#002FA7] rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white text-xl font-bold">1</span>
              </div>
              <h4 className="text-lg font-bold mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Simple Card</h4>
              <p className="text-sm text-[#52525B]">Clean design with border and padding</p>
              <code className="text-xs font-mono text-[#52525B] block mt-4">border + padding + rounded</code>
            </div>

            {/* Card 2 - Shadow */}
            <div className="bg-white p-8 rounded-xl shadow-2xl hover:shadow-3xl transition-shadow" data-testid="card-shadow">
              <div className="w-12 h-12 bg-[#FF2A2A] rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white text-xl font-bold">2</span>
              </div>
              <h4 className="text-lg font-bold mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Shadow Card</h4>
              <p className="text-sm text-[#52525B]">Elevated with box-shadow effect</p>
              <code className="text-xs font-mono text-[#52525B] block mt-4">box-shadow: 2xl</code>
            </div>

            {/* Card 3 - Gradient */}
            <div className="bg-gradient-to-br from-[#002FA7] to-[#00227A] p-8 rounded-xl text-white hover:scale-105 transition-transform" data-testid="card-gradient">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white text-xl font-bold">3</span>
              </div>
              <h4 className="text-lg font-bold mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Gradient Card</h4>
              <p className="text-sm text-white/80">Colorful background with transform</p>
              <code className="text-xs font-mono text-white/60 block mt-4">gradient + transform</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
