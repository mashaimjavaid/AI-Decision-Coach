import React, { useState } from 'react';
import { PageView } from '../types';
import { Mail, MapPin, Building, Send, CheckCircle2, ChevronDown } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageView) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('Jane Doe');
  const [email, setEmail] = useState('jane@example.com');
  const [subject, setSubject] = useState('Technical Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setMessage('');
    }, 500);
  };

  const contactFaqs = [
    {
      q: 'How secure is my decision data?',
      a: 'We employ enterprise-grade AES-256 encryption for all data at rest and TLS 1.3 for data in transit. Your proprietary decision models never leave our secure VPC.',
    },
    {
      q: 'Can I request a custom logic framework?',
      a: 'Absolutely. Our team of data scientists and domain experts work with enterprise customers to build custom decision models.',
    },
    {
      q: 'What is the typical response time?',
      a: 'For technical support, our Premium tier users receive a guaranteed response within 1 hour. Standard queries are handled within 24 hours.',
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full">
            Customer Experience & Support
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch with our Experts
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Have questions about our AI models or need technical support? We're here to help you decide with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs">
            
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Message Received!</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Thank you for reaching out. Our support engineering team has received your message and will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 bg-blue-600 text-white text-xs font-bold px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Technical Support</option>
                    <option>Feature Request</option>
                    <option>Billing & Plans</option>
                    <option>Enterprise Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-7 py-3 rounded-xl shadow-xs transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}

          </div>

          {/* Cards Column (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Support Email</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Our dedicated team is available 24/7 for technical queries.
                </p>
                <p className="text-xs font-bold text-blue-600 mt-2">
                  support@aidecisioncoach.com
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-start gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Global Headquarters</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Visit us or send mail to our main office.
                </p>
                <p className="text-xs font-medium text-slate-700 mt-2">
                  1200 Innovation Drive, Suite 400<br />San Francisco, CA 94105
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-start gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl shrink-0">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Partnership Inquiries</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Collaborate with us to expand AI decision logic.
                </p>
                <p className="text-xs font-bold text-blue-600 mt-2">
                  partners@aidecisioncoach.com
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-blue-100/70 border border-blue-200 text-center">
              <h4 className="font-bold text-blue-900 text-sm">Intelligence in Every Connection</h4>
              <p className="text-xs text-blue-700 mt-1">
                We respond to 98% of inquiries within 2 hours during business schedules.
              </p>
            </div>

          </div>

        </div>

        {/* Common Questions Accordion */}
        <div className="mt-16 max-w-3xl mx-auto bg-white p-8 rounded-3xl border border-slate-200/80">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-6">
            Common Questions
          </h2>
          <div className="space-y-4">
            {contactFaqs.map((faq, idx) => (
              <div key={idx} className="border-b border-slate-100 pb-3">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-bold text-slate-900 text-sm hover:text-blue-600 py-2"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-blue-600' : ''}`} />
                </button>
                {openFaq === idx && (
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
