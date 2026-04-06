import React from 'react';
import { Link2, Image } from 'lucide-react';

export default function HTMLLinksImagesSection() {
  return (
    <section className="py-24 bg-[#F4F4F5]" data-testid="html-links-images-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            Links & Images
          </h2>
          <p className="text-base text-[#52525B]" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Connect pages and display visual content
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-1 border border-[#E4E4E7]">
          {/* Links */}
          <div className="p-12 bg-white border-r border-[#E4E4E7]" data-testid="html-link-card">
            <div className="flex items-center gap-3 mb-6">
              <Link2 className="w-8 h-8 text-[#002FA7]" />
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;a&gt;</code>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Anchor Links
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Create hyperlinks to other pages or resources</p>
            
            <div className="space-y-4">
              <div className="bg-[#0A0A0A] p-4 rounded">
                <code className="text-xs font-mono text-[#E4E4E7]">
                  &lt;a href="https://example.com"&gt;Visit Site&lt;/a&gt;
                </code>
              </div>
              <div className="bg-[#F4F4F5] p-6 rounded border border-[#E4E4E7]">
                <a href="#" className="text-[#002FA7] underline hover:text-[#00227A] transition-colors" data-testid="example-link">
                  This is a clickable link
                </a>
                <br/><br/>
                <a href="#" className="text-[#FF2A2A] font-medium hover:underline transition-all" data-testid="example-link-styled">
                  Styled link with hover effect
                </a>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="p-12 bg-white" data-testid="html-image-card">
            <div className="flex items-center gap-3 mb-6">
              <Image className="w-8 h-8 text-[#002FA7]" />
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;img&gt;</code>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Images
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Display visual content on web pages</p>
            
            <div className="space-y-4">
              <div className="bg-[#0A0A0A] p-4 rounded">
                <code className="text-xs font-mono text-[#E4E4E7]">
                  &lt;img src="image.jpg" alt="Description" /&gt;
                </code>
              </div>
              <div className="bg-[#F4F4F5] p-6 rounded border border-[#E4E4E7]">
                <img 
                  src="https://static.prod-images.emergentagent.com/jobs/23965485-3b6b-4afa-a33a-94757f70abf0/images/4eb8bd9ff797724a3655088e111e179e6ca4589fed185e1079cd377df1685425.png"
                  alt="HTML Structure"
                  className="w-full h-32 object-cover rounded"
                  data-testid="example-image"
                />
                <p className="text-xs text-[#52525B] mt-2">Image with responsive sizing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
