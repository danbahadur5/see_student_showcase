import React from 'react';
import { Table, List } from 'lucide-react';

export default function HTMLTablesListsSection() {
  return (
    <section className="py-24 bg-white" data-testid="html-tables-lists-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-[#0A0A0A] tracking-tight mb-4"
            style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}
          >
            Tables & Lists
          </h2>
          <p className="text-base text-[#52525B]" style={{ fontFamily: 'Work Sans, sans-serif' }}>
            Organize and structure data effectively
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Tables */}
          <div data-testid="html-table-card">
            <div className="flex items-center gap-3 mb-6">
              <Table className="w-8 h-8 text-[#002FA7]" />
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;table&gt;</code>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              HTML Tables
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Display tabular data in rows and columns</p>
            
            <div className="bg-[#F4F4F5] p-6 rounded border border-[#E4E4E7]">
              <table className="w-full border-collapse" data-testid="example-table">
                <thead>
                  <tr className="bg-[#002FA7] text-white">
                    <th className="border border-[#E4E4E7] p-3 text-left text-sm font-semibold">Tag</th>
                    <th className="border border-[#E4E4E7] p-3 text-left text-sm font-semibold">Purpose</th>
                    <th className="border border-[#E4E4E7] p-3 text-left text-sm font-semibold">Type</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="border border-[#E4E4E7] p-3 text-sm font-mono">&lt;div&gt;</td>
                    <td className="border border-[#E4E4E7] p-3 text-sm">Container</td>
                    <td className="border border-[#E4E4E7] p-3 text-sm">Block</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-[#E4E4E7] p-3 text-sm font-mono">&lt;span&gt;</td>
                    <td className="border border-[#E4E4E7] p-3 text-sm">Inline wrapper</td>
                    <td className="border border-[#E4E4E7] p-3 text-sm">Inline</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-[#E4E4E7] p-3 text-sm font-mono">&lt;p&gt;</td>
                    <td className="border border-[#E4E4E7] p-3 text-sm">Paragraph</td>
                    <td className="border border-[#E4E4E7] p-3 text-sm">Block</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Lists */}
          <div data-testid="html-list-card">
            <div className="flex items-center gap-3 mb-6">
              <List className="w-8 h-8 text-[#002FA7]" />
              <code className="text-sm font-mono text-[#FF2A2A] bg-[#0A0A0A] px-3 py-1 rounded">&lt;ul&gt; &lt;ol&gt;</code>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0A0A0A]" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>
              HTML Lists
            </h3>
            <p className="text-sm text-[#52525B] mb-6">Create ordered and unordered lists</p>
            
            <div className="space-y-6">
              <div className="bg-[#F4F4F5] p-6 rounded border border-[#E4E4E7]">
                <h4 className="text-sm font-bold mb-3 text-[#0A0A0A]">Unordered List (ul)</h4>
                <ul className="list-disc list-inside space-y-2 text-sm text-[#52525B]" data-testid="example-ul">
                  <li>First list item</li>
                  <li>Second list item</li>
                  <li>Third list item</li>
                  <li>Fourth list item</li>
                </ul>
              </div>

              <div className="bg-[#F4F4F5] p-6 rounded border border-[#E4E4E7]">
                <h4 className="text-sm font-bold mb-3 text-[#0A0A0A]">Ordered List (ol)</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#52525B]" data-testid="example-ol">
                  <li>HTML fundamentals</li>
                  <li>CSS styling</li>
                  <li>JavaScript basics</li>
                  <li>Responsive design</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
