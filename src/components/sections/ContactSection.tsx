import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-sm font-medium mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">We're Here to Help</h2>
          <p className="text-brand-body text-lg max-w-2xl mx-auto">
            Have questions about the EIN process? Our team is ready to assist you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {[
              {
                icon: Mail,
                title: 'Email Support',
                info: 'support@einpro.com',
                detail: 'Response within 2 hours',
                href: 'mailto:support@einpro.com',
              },
              {
                icon: Phone,
                title: 'Phone Support',
                info: '+1 (800) 555-1234',
                detail: 'Mon-Fri, 9AM-8PM EST',
                href: 'tel:+18005551234',
              },
              {
                icon: MapPin,
                title: 'Office',
                info: '1234 Business Ave, Suite 100',
                detail: 'New York, NY 10001',
                href: '#',
              },
              {
                icon: Clock,
                title: '24/7 Live Chat',
                info: 'Always Available',
                detail: 'Instant AI + human support',
                href: '#',
              },
            ].map(({ icon: Icon, title, info, detail, href }) => (
              <a
                key={title}
                href={href}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-border hover:border-brand-primary hover:shadow-soft transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-primary/20 transition-all">
                  <Icon className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <p className="text-brand-navy/60 text-xs font-medium mb-0.5">{title}</p>
                  <p className="text-brand-navy font-semibold text-sm">{info}</p>
                  <p className="text-brand-body text-xs">{detail}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-premium border border-border">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-2">Message Sent!</h3>
                <p className="text-brand-body text-sm">We'll get back to you within 2 hours. Check your inbox for confirmation.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-6 btn-outline text-sm px-6 py-2.5"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-brand-navy mb-6">Send us a message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="John Smith"
                        required
                      />
                    </div>
                    <div>
                      <label className="label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Subject</label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="">Select a subject...</option>
                      <option>General Inquiry</option>
                      <option>Application Status</option>
                      <option>Document Upload Issue</option>
                      <option>Billing & Payments</option>
                      <option>Refund Request</option>
                      <option>Technical Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      className="input-field resize-none"
                      placeholder="Tell us how we can help you..."
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-base py-3.5">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                  <p className="text-brand-body text-xs text-center">
                    By submitting, you agree to our Privacy Policy. We'll respond within 2 hours.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
