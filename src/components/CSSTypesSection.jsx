import React, { useState } from 'react';
import { Palette } from 'lucide-react';

export default function CSSTypesSection() {
  return (
    <section id="css-section" className="py-24 bg-white" data-testid="css-types-section">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <Palette className="w-6 h-6 text-[#FF2A2A]" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#52525B]">
              CSS Fundamentals
            </span>
          </div>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            CSS Types & Selectors
          </h2>
          <p className="text-base md:text-lg text-[#52525B] max-w-2xl mx-auto" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Different ways to apply CSS styling to your HTML
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-1 border border-[#E4E4E7] mb-12">
          {/* Inline CSS */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white" data-testid="css-inline-card">
            <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">Inline</code>
            <h3 className="text-xl font-bold my-4 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Inline CSS
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Applied directly to elements using style attribute</p>
            <div className="bg-[#0A0A0A] p-4 rounded mb-4">
              <code className="text-xs font-mono text-[#E4E4E7]">
                &lt;p style="color: blue;"&gt;Text&lt;/p&gt;
              </code>
            </div>
            <p style={{color: '#002FA7', fontWeight: 'bold', fontSize: '14px'}} data-testid="inline-example">
              This text is styled inline
            </p>
          </div>

          {/* Internal CSS */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white" data-testid="css-internal-card">
            <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">Internal</code>
            <h3 className="text-xl font-bold my-4 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Internal CSS
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Defined in &lt;style&gt; tag within HTML head</p>
            <div className="bg-[#0A0A0A] p-4 rounded mb-4">
              <code className="text-xs font-mono text-[#E4E4E7]">
                &lt;style&gt;<br/>
                &nbsp;&nbsp;.class {'{'} color: red; {'}'}<br/>
                &lt;/style&gt;
              </code>
            </div>
            <div className="internal-example" style={{padding: '12px', backgroundColor: '#F4F4F5', borderRadius: '8px', border: '1px solid #E4E4E7'}} data-testid="internal-example">
              <p className="text-sm font-medium text-[#FF2A2A]">Styled with internal CSS</p>
            </div>
          </div>

          {/* External CSS */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white" data-testid="css-external-card">
            <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">External</code>
            <h3 className="text-xl font-bold my-4 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              External CSS
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Linked from separate .css file</p>
            <div className="bg-[#0A0A0A] p-4 rounded mb-4">
              <code className="text-xs font-mono text-[#E4E4E7]">
                &lt;link rel="stylesheet" href="style.css"&gt;
              </code>
            </div>
            <div className="external-styled" data-testid="external-example">
              <p className="text-sm">Most common and maintainable approach</p>
            </div>
          </div>
        </div>

        {/* CSS Properties Demo */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Background */}
          <div className="bg-gradient-to-br from-[#002FA7] to-[#00227A] p-8 rounded-lg text-white" data-testid="css-bg-demo">
            <h4 className="font-bold mb-2" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Background</h4>
            <code className="text-xs font-mono">background: gradient</code>
          </div>

          {/* Text Color */}
          <div className="bg-white p-8 rounded-lg border border-[#E4E4E7]" data-testid="css-text-demo">
            <h4 className="font-bold mb-2 text-[#FF2A2A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Text Color</h4>
            <code className="text-xs font-mono text-[#52525B]">color: #FF2A2A</code>
          </div>

          {/* Font Size */}
          <div className="bg-white p-8 rounded-lg border border-[#E4E4E7]" data-testid="css-font-demo">
            <h4 className="font-bold mb-2 text-2xl" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Font Size</h4>
            <code className="text-xs font-mono text-[#52525B]">font-size: 24px</code>
          </div>

          {/* Image with Background */}
          <div className="relative overflow-hidden rounded-lg" data-testid="css-bgimage-demo">
            <img 
              src="https://static.prod-images.emergentagent.com/jobs/23965485-3b6b-4afa-a33a-94757f70abf0/images/b8b9593c582f60ffa0046c46032fac3f9b1d546a7b8f9f63fc4e8900ab9f5d71.png"
              alt="Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <code className="text-xs font-mono text-white">background-image</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
