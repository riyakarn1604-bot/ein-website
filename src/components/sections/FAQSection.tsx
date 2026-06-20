import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/mockData';
import clsx from 'clsx';

const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('1');

  const toggle = (id: string) => setOpenId(openId === id ? null : id);

  return (
    <section id="faq" className="py-24 bg-brand-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-sm font-medium mb-4">
            FAQ
          </div>
          <h2 className="section-title mb-4">Frequently Asked Questions</h2>
          <p className="section-subtitle mx-auto">
            Everything you need to know about the EIN application process.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={clsx(
                  'faq-item',
                  isOpen && 'shadow-card'
                )}
              >
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-start justify-between gap-4 p-5 text-left hover:bg-gray-50/50 transition-colors duration-200"
                >
                  <div className="flex items-start gap-3">
                    <div className={clsx(
                      'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 transition-all duration-300',
                      isOpen ? 'bg-brand-accent text-white' : 'bg-brand-primary/10 text-brand-primary'
                    )}>
                      {item.id}
                    </div>
                    <span className={clsx(
                      'font-semibold text-sm sm:text-base transition-colors duration-200',
                      isOpen ? 'text-brand-accent' : 'text-brand-navy'
                    )}>
                      {item.question}
                    </span>
                  </div>
                  <div className={clsx(
                    'flex-shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-all duration-300',
                    isOpen ? 'bg-brand-accent text-white rotate-180' : 'bg-brand-primary/10 text-brand-primary'
                  )}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div className={clsx('accordion-content', isOpen && 'open')}>
                  <div className="px-5 pb-5 ml-9">
                    <p className="text-brand-body text-sm leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <div className="mt-12 text-center bg-white rounded-3xl p-8 border border-border shadow-soft">
          <h3 className="font-bold text-brand-navy text-lg mb-2">Still have questions?</h3>
          <p className="text-brand-body text-sm mb-5">Our support team is available 24/7 to help you.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="mailto:support@einpro.com" className="btn-outline text-sm px-6 py-2.5">
              Email Support
            </a>
            <button
              onClick={() => {
                const chatBtn = document.querySelector('.fixed.bottom-6.right-6 button') as HTMLButtonElement;
                chatBtn?.click();
              }}
              className="btn-primary text-sm px-6 py-2.5"
            >
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
