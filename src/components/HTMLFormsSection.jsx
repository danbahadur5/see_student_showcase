import React, { useState } from 'react';
import { FormInput } from 'lucide-react';

export default function HTMLFormsSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-24 bg-[#F4F4F5]" data-testid="html-forms-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            Forms & Elements
          </h2>
          <p className="text-base text-[#52525B]" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Inline elements (span) and block elements (div)
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Example */}
          <div className="bg-white p-8 rounded-lg border border-[#E4E4E7]" data-testid="html-form-card">
            <div className="flex items-center gap-3 mb-6">
              <FormInput className="w-8 h-8 text-[#002FA7]" />
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;form&gt;</code>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              HTML Forms
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Collect user input with various form elements</p>
            
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="example-form">
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A] mb-2">Name</label>
                <input 
                  type="text"
                  className="w-full px-4 py-2 border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002FA7]"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  data-testid="form-name-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A] mb-2">Email</label>
                <input 
                  type="email"
                  className="w-full px-4 py-2 border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002FA7]"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  data-testid="form-email-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A] mb-2">Message</label>
                <textarea 
                  className="w-full px-4 py-2 border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002FA7] h-24 resize-none"
                  placeholder="Your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  data-testid="form-message-textarea"
                />
              </div>
              <button 
                type="submit"
                className="w-full px-6 py-3 bg-[#002FA7] text-white font-medium rounded-lg hover:bg-[#00227A] transition-colors"
                data-testid="form-submit-button"
              >
                Submit Form
              </button>
              {submitted && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg" data-testid="form-success-message">
                  <p className="text-sm text-green-800">✓ Form submitted successfully!</p>
                </div>
              )}
            </form>
          </div>

          {/* Block vs Inline Elements */}
          <div className="bg-white p-8 rounded-lg border border-[#E4E4E7]" data-testid="html-elements-card">
            <div className="mb-6">
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;div&gt; &lt;span&gt;</code>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              Block vs Inline Elements
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Understanding element display types</p>
            
            <div className="space-y-6">
              {/* Block Element */}
              <div>
                <h4 className="text-sm font-bold mb-3 text-[#0A0A0A]">Block Element (div)</h4>
                <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7]">
                  <div className="bg-[#002FA7] text-white p-4 rounded mb-2" data-testid="example-div-1">
                    First div block
                  </div>
                  <div className="bg-[#002FA7] text-white p-4 rounded mb-2" data-testid="example-div-2">
                    Second div block
                  </div>
                  <p className="text-xs text-[#52525B] mt-2">* Each div takes full width</p>
                </div>
              </div>

              {/* Inline Element */}
              <div>
                <h4 className="text-sm font-bold mb-3 text-[#0A0A0A]">Inline Element (span)</h4>
                <div className="bg-[#F4F4F5] p-4 rounded border border-[#E4E4E7]">
                  <p className="text-sm">
                    This is <span className="bg-yellow-200 px-2 py-1 font-semibold" data-testid="example-span-1">inline span</span> and 
                    <span className="bg-[#FF2A2A] text-white px-2 py-1 font-semibold" data-testid="example-span-2"> another span</span> in 
                    the same line.
                  </p>
                  <p className="text-xs text-[#52525B] mt-2">* Spans flow with text</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
