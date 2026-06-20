import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-primary text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/20">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready to get your EIN?</h3>
              <p className="text-white/70">Start your application today — fast, secure, and IRS compliant.</p>
            </div>
            <Link
              to="/apply"
              className="btn-primary flex-shrink-0 text-base px-8 py-3.5"
            >
              Apply Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-brand-accent flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl">EIN<span className="text-brand-accent">Pro</span></span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              The most trusted EIN application service for entrepreneurs and businesses worldwide. IRS compliant, secure, and professional.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-white/60 text-sm hover:text-brand-accent transition-colors duration-200"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5">Services</h4>
            <ul className="space-y-3">
              {['EIN Application', 'Priority Processing', 'Document Review', 'Legal Consultation', 'Amendment Filing', 'Annual Compliance'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 text-sm hover:text-brand-accent transition-colors duration-200 flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-5">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'How It Works', 'Pricing', 'Blog', 'Press', 'Careers', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 text-sm hover:text-brand-accent transition-colors duration-200 flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5">Contact</h4>
            <div className="space-y-4">
              <a href="mailto:support@einpro.com" className="flex items-center gap-3 text-white/60 text-sm hover:text-brand-accent transition-colors group">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all flex-shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                support@einpro.com
              </a>
              <a href="tel:+18005551234" className="flex items-center gap-3 text-white/60 text-sm hover:text-brand-accent transition-colors group">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all flex-shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                +1 (800) 555-1234
              </a>
              <div className="flex items-start gap-3 text-white/60 text-sm">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>1234 Business Ave, Suite 100<br />New York, NY 10001</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-white/70 text-xs mb-3 font-medium">Subscribe for updates</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                />
                <button className="px-4 py-2 rounded-xl bg-brand-accent text-white font-semibold text-sm hover:bg-brand-accent/90 transition-all hover:scale-105 active:scale-95">
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            © {currentYear} EINPro. All rights reserved. Not affiliated with the IRS.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse-soft" />
            <span className="text-white/50 text-sm">All systems operational</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-white/50 text-xs hover:text-brand-accent transition-colors">Privacy</a>
            <a href="#" className="text-white/50 text-xs hover:text-brand-accent transition-colors">Terms</a>
            <a href="#" className="text-white/50 text-xs hover:text-brand-accent transition-colors">GDPR</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
