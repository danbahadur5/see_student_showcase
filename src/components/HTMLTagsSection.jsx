import React from 'react';
import { FileCode2 } from 'lucide-react';

export default function HTMLTagsSection() {
  return (
    <section id="html-section" className="py-24 bg-white" data-testid="html-tags-section">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <FileCode2 className="w-6 h-6 text-[#FF2A2A]" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#52525B]">
              HTML Fundamentals
            </span>
          </div>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            HTML Introduction Tags
          </h2>
          <p className="text-base md:text-lg text-[#52525B] max-w-2xl mx-auto" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Essential HTML tags that form the foundation of web content
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1 border border-[#E4E4E7]">
          {/* Heading Tag */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] transition-colors group" data-testid="html-h1-card">
            <div className="mb-4">
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;h1&gt;</code>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Heading Tags
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Define headings from h1 to h6</p>
            <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7]">
              <h1 className="text-2xl font-bold">This is H1</h1>
              <h2 className="text-xl font-bold">This is H2</h2>
              <h3 className="text-lg font-bold">This is H3</h3>
            </div>
          </div>

          {/* Paragraph Tag */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] transition-colors group" data-testid="html-p-card">
            <div className="mb-4">
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;p&gt;</code>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Paragraph Tag
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Defines a paragraph of text</p>
            <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7]">
              <p className="text-sm">
                This is a paragraph element. It contains text content and automatically adds spacing before and after.
              </p>
            </div>
          </div>

          {/* Marquee Tag */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] transition-colors group" data-testid="html-marquee-card">
            <div className="mb-4">
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;marquee&gt;</code>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Marquee Tag
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Creates scrolling text (deprecated)</p>
            <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7] overflow-hidden">
              <marquee className="text-sm text-[#002FA7] font-medium">⭐ Scrolling text example</marquee>
            </div>
          </div>

          {/* Mark/Highlight Tag */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] transition-colors group" data-testid="html-mark-card">
            <div className="mb-4">
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;mark&gt;</code>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Highlight Tag
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Highlights important text</p>
            <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7]">
              <p className="text-sm">This is <mark className="bg-yellow-200 px-1">highlighted text</mark> in a sentence.</p>
            </div>
          </div>

          {/* Break Tag */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] transition-colors group" data-testid="html-br-card">
            <div className="mb-4">
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;br&gt;</code>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Line Break
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Inserts a line break</p>
            <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7]">
              <p className="text-sm">First line<br/>Second line<br/>Third line</p>
            </div>
          </div>

          {/* Horizontal Rule */}
          <div className="p-8 border-r border-b border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] transition-colors group" data-testid="html-hr-card">
            <div className="mb-4">
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;hr&gt;</code>
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Horizontal Rule
            </h3>
            <p className="text-sm text-[#52525B] mb-4">Creates a thematic break</p>
            <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7]">
              <p className="text-sm mb-2">Content above</p>
              <hr className="border-[#E4E4E7]"/>
              <p className="text-sm mt-2">Content below</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
