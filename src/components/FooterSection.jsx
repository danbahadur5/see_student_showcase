import React from 'react';
import { Code2, Github, Twitter, Mail, LogOutIcon } from 'lucide-react';
import Logo from '../whitelogo.svg'
export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] text-white py-16" data-testid="footer-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
          
           {/* Logo */}
           <div className="flex items-center gap-3" data-testid="nav-logo">

<img src={Logo} alt="Logo" className="w-25 h-10" />
 </div>
            <p className="text-sm text-[#E4E4E7] mb-6 max-w-md">
              Your comprehensive guide to mastering web development fundamentals. 
              Learn HTML and CSS through interactive examples and real-world applications.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#002FA7] transition-colors" data-testid="footer-github">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#002FA7] transition-colors" data-testid="footer-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#002FA7] transition-colors" data-testid="footer-email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#E4E4E7]">
              <li><a href="#html-section" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-html">HTML Basics</a></li>
              <li><a href="#css-section" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-css">CSS Styling</a></li>
              <li><a href="#examples-section" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-examples">Examples</a></li>
              <li><a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-tutorials">Tutorials</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4" style={{ fontFamily: 'Cabinet Grotesk, sans-serif' }}>Resources</h4>
            <ul className="space-y-2 text-sm text-[#E4E4E7]">
              <li><a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-docs">Documentation</a></li>
              <li><a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-guides">Guides</a></li>
              <li><a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-blog">Blog</a></li>
              <li><a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-link-support">Support</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#E4E4E7]">
              © {currentYear} HTML & CSS Hub. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-[#E4E4E7]">
              <a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-privacy">Privacy Policy</a>
              <a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-terms">Terms of Service</a>
              <a href="#" className="hover:text-[#002FA7] transition-colors" data-testid="footer-contact">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
