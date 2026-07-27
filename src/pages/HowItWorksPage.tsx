import React, { useState } from 'react';
import { PageView } from '../types';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, ChevronDown, Copy, Check, Target, Cpu, Award } from 'lucide-react';

interface HowItWorksPageProps {
  onNavigate: (page: PageView, initialPrompt?: string) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopyPrompt = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const promptsList = [
    {
      id: 'fin',
      category: 'FINANCIAL',
      title: 'Should I invest in [X]?',
      template: 'Compare a $[Amount] investment in [Asset] vs holding in cash. Risk tolerance is [Low/Med/High] and goal is [Retirement/Growth] over [Years] years.',
    },
    {
      id: 'car',
      category: 'CAREER',
      title: 'Career Path A vs B',
      template: 'Compare a Role in [Field A] (Higher salary, high stress) vs [Field B] (Lower salary, remote). Priorities: Family time and long-term stability.',
    },
    {
      id: 'strat',
      category: 'STRATEGIC',
      title: 'Is it time to pivot?',
      template: 'My business in [Industry] has seen [X]% growth but [Y] competition. Analyze if I should continue current operations or shift to [New Model].',
    },
    {
      id: 'pers',
      category: 'PERSONAL',
      title: 'Relocation Analysis',
      template: 'Evaluate moving from [City A] to [City B]. Consider cost of living, proximity to parents, and job opportunities for [Profession].',
    },
  ];

  const faqs = [
    {
      q: 'How does the AI Decision Coach assess risk?',
      a: 'We employ multi-variable probability modeling and psychological framework analysis to evaluate worst-case scenarios, opportunity costs, and long-term consequences for each option.',
    },
    {
      q: 'Is my sensitive personal data private?',
      a: 'Yes. We employ enterprise-grade AES-256 encryption for data at rest and TLS 1.3 in transit. Your proprietary decision models and private data never leave our secure VPC and are never used to train public models without consent.',
    },
    {
      q: 'What if the decision has more than two options?',
      a: 'Our comparison engine supports multi-option analysis. Simply mention all available choices in your dilemma input, and the AI will build a comprehensive comparison matrix.',
    },
    {
      q: 'Can I export or share my decision report?',
      a: 'Absolutely. Every completed analysis can be exported as a PDF report or shared via a secure read-only link for team or family consultation.',
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full">
            Methodology & Framework
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Precision in Every Choice
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            AI Decision Coach combines behavioral science with advanced machine learning to help you navigate life's most critical pivots with clarity and confidence.
          </p>
        </div>

        {/* 3 Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">01</span>
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Define & Input</h3>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Clearly articulate your dilemma. Our adaptive interface prompts you for context, variables, and potential outcomes to build a comprehensive data model.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">02</span>
              <Cpu className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Intelligent Analysis</h3>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              The engine processes your data through a rigorous framework: risk assessment, opportunity mapping, and long-term impact forecasting.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">03</span>
              <Award className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Recommendation</h3>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Receive a data-backed path forward. Each recommendation includes a confidence score and a detailed breakdown of pros, cons, and next steps.
            </p>
          </div>
        </div>

        {/* The Systematic Advantage Diagram */}
        <div className="my-16 p-8 sm:p-12 rounded-3xl bg-blue-50/70 border border-blue-200/60 text-center">
          <h2 className="text-2xl font-bold text-slate-900">The Systematic Advantage</h2>
          <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">1</div>
              <span className="font-bold text-slate-800 text-sm">GATHER CONTEXT</span>
            </div>
            <div className="hidden md:block w-12 h-0.5 bg-blue-300" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">2</div>
              <span className="font-bold text-slate-800 text-sm">PROCESS FACTORS</span>
            </div>
            <div className="hidden md:block w-12 h-0.5 bg-blue-300" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">3</div>
              <span className="font-bold text-slate-800 text-sm">DECIDE WITH CONFIDENCE</span>
            </div>
          </div>
        </div>

        {/* Mastering the Prompt Section */}
        <div className="my-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Mastering the Prompt</h2>
            <p className="text-sm text-slate-600 mt-2">
              The quality of your decision analysis depends on the clarity of your input. Use these high-performance templates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {promptsList.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3 relative group">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                  <button
                    onClick={() => handleCopyPrompt(item.id, item.template)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors"
                    title="Copy template"
                  >
                    {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 font-mono">
                  "{item.template}"
                </p>
                <button
                  onClick={() => onNavigate('analyze', item.template)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 pt-1"
                >
                  <span>Use This Template in Analysis</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="my-16 max-w-3xl mx-auto bg-white p-8 rounded-3xl border border-slate-200/80">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Built on Logical Frameworks
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-slate-100 pb-4">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-bold text-slate-900 text-base hover:text-blue-600 py-2"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-blue-600' : ''}`} />
                </button>
                {openFaq === idx && (
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-1">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner CTA */}
        <div className="p-10 rounded-3xl bg-blue-600 text-white text-center space-y-6 shadow-xl">
          <h2 className="text-3xl font-extrabold">Ready to make better decisions?</h2>
          <p className="text-blue-100 text-sm max-w-xl mx-auto">
            Start your first analysis today. No credit card required.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              onClick={() => onNavigate('analyze')}
              className="bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-all shadow-md"
            >
              Get Started Free
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
