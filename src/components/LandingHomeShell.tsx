import React, { useState } from 'react';
import { PageView } from '../types';
import { Sparkles, ArrowRight, BarChart3, ShieldCheck, Scale, CheckCircle2, ChevronRight, Laptop, Briefcase, Code, GraduationCap, Building2 } from 'lucide-react';

interface LandingHomeShellProps {
  isLoggedIn: boolean;
  onNavigate: (page: PageView, initialPrompt?: string) => void;
}

export const LandingHomeShell: React.FC<LandingHomeShellProps> = ({ isLoggedIn, onNavigate }) => {
  const [selectedExampleModal, setSelectedExampleModal] = useState<string | null>(null);

  const handleStartAnalysis = (promptText?: string) => {
    if (isLoggedIn) {
      onNavigate('analyze', promptText);
    } else {
      onNavigate('login');
    }
  };

  const sampleScenarios = [
    {
      id: 'laptop',
      icon: <Laptop className="w-5 h-5 text-blue-600" />,
      category: 'TECH & BUDGET',
      title: 'Gaming Laptop vs. Lightweight Ultrabook',
      prompt: 'Should I buy a heavy gaming laptop for university or a lightweight ultrabook with long battery life?',
      summary: 'Compares graphics performance, battery longevity, weight, and price-to-value ratio.',
    },
    {
      id: 'job',
      icon: <Briefcase className="w-5 h-5 text-indigo-600" />,
      category: 'CAREER GROWTH',
      title: 'Job Offer A (Startup) vs. Job Offer B (Corporate)',
      prompt: 'Should I accept Job Offer A (Senior PM at high growth startup with hybrid schedule) or Job Offer B (Lead PM at enterprise corporate with higher base salary)?',
      summary: 'Evaluates base cash, equity upside, remote work policy, and burnout risk.',
    },
    {
      id: 'framework',
      icon: <Code className="w-5 h-5 text-emerald-600" />,
      category: 'DEVELOPMENT',
      title: 'Flutter vs. React Native Framework',
      prompt: 'I am a final-year CS student with a limited budget. Should I learn Flutter or React Native to enter mobile app dev quickly?',
      summary: 'Analyzes learning curve, job market demand, native performance, and ecosystem size.',
    },
    {
      id: 'abroad',
      icon: <GraduationCap className="w-5 h-5 text-amber-600" />,
      category: 'EDUCATION',
      title: 'Study Abroad vs. Local Master Degree',
      prompt: 'Should I pursue a Master degree abroad in Europe or stay local and continue working full-time?',
      summary: 'Balances tuition costs, career networking, visa difficulties, and personal growth.',
    },
    {
      id: 'housing',
      icon: <Building2 className="w-5 h-5 text-purple-600" />,
      category: 'LIFESTYLE',
      title: 'Live in Campus Hostel vs. Commute Daily',
      prompt: 'Should I live in a university hostel close to classes or commute 1 hour daily from home to save money?',
      summary: 'Weighs housing expense against social connection, commute fatigue, and study time.',
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-700 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Now with Multi-Variable AI Logic</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                What decision are you struggling with today?
              </h1>

              {/* Subhead */}
              <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl">
                Think Smarter. Decide with Confidence. Our AI-powered coach helps you evaluate trade-offs, weigh options, and make structured, data-driven decisions.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <button
                  onClick={() => handleStartAnalysis()}
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base px-7 py-3.5 rounded-2xl shadow-md hover:shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>{isLoggedIn ? 'Start Analysis' : 'Start Free Analysis'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('examples-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-base px-6 py-3.5 rounded-2xl border border-slate-300 shadow-xs transition-all"
                >
                  <span>See Example</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex items-center gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Structured Framework</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>No Bias or Emotion</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Instant JSON Insights</span>
                </div>
              </div>

            </div>

            {/* Right Hero Graphic Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-200/80">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                    LIVE MODEL ENGINE
                  </span>
                </div>

                {/* Simulated Analysis Cards */}
                <div className="mt-6 space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">OPTION A</p>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">Job Offer A (Startup)</p>
                      <div className="mt-2 w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="w-[88%] h-full bg-blue-600 rounded-full" />
                      </div>
                    </div>
                    <span className="text-sm font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-xl">
                      88 / 100
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">OPTION B</p>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">Job Offer B (Enterprise)</p>
                      <div className="mt-2 w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="w-[64%] h-full bg-slate-400 rounded-full" />
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-xl">
                      64 / 100
                    </span>
                  </div>

                  {/* Recommendation snippet */}
                  <div className="p-4 rounded-2xl bg-blue-600 text-white shadow-md flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-blue-200">Recommendation</p>
                        <p className="text-xs font-bold text-white">Primary Choice: Job Offer A</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/80" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* SCIENTIFIC ANALYSIS, HUMAN CLARITY SECTION */}
      <section className="py-20 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Scientific Analysis, Human Clarity
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-3 max-w-2xl mx-auto">
            We bridge the gap between intuition and logic, guiding you through a structured decision-making process.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 text-left">
            
            {/* Feature Card 1 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Smart Analysis</h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Our engine evaluates your variables against proven cognitive frameworks to identify hidden biases and logical fallacies in your decision.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Trusted by 10k+ decision makers</span>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="p-8 rounded-3xl bg-blue-600 text-white shadow-lg flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Clear Recommendations</h3>
                <p className="text-sm text-blue-100 mt-3 leading-relaxed">
                  Receive a structured output that doesn't just tell you "what" to do, but explains the detailed "why" based on your specific criteria and priorities.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-blue-500/60 flex items-center justify-between relative z-10">
                <button 
                  onClick={() => handleStartAnalysis()}
                  className="bg-white text-blue-700 hover:bg-blue-50 text-xs font-bold px-4 py-2 rounded-xl transition-colors"
                >
                  Try Smart Suggest
                </button>
                <ShieldCheck className="w-5 h-5 text-blue-200" />
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Comparison Table</h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Visualize every trade-off side-by-side. Our dynamic comparison engine handles multiple criteria, weighting each based on your priorities.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-200/60 space-y-2 text-xs font-medium text-slate-500">
                <div className="flex items-center justify-between">
                  <span>Variable Weighting</span>
                  <span className="font-bold text-slate-700">Included</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Risk Probability Scoring</span>
                  <span className="font-bold text-slate-700">Automated</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* EXAMPLE SCENARIOS SECTION */}
      <section id="examples-section" className="py-20 bg-slate-50 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold tracking-wider uppercase text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                Interactive Examples
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-3">
                Real Dilemmas Analyzed by AI
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Click any scenario to see how the AI structures options, factors, pros/cons, and recommendations.
              </p>
            </div>
            <button
              onClick={() => handleStartAnalysis()}
              className="mt-4 md:mt-0 text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>Create Your Own Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleScenarios.map((scenario) => (
              <div
                key={scenario.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-extrabold text-slate-500 tracking-wider">
                      {scenario.category}
                    </span>
                    <div className="p-2 rounded-xl bg-slate-50 group-hover:bg-blue-50 transition-colors">
                      {scenario.icon}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                    {scenario.title}
                  </h3>

                  <p className="text-xs text-slate-500 italic mt-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    "{scenario.prompt}"
                  </p>

                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {scenario.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => handleStartAnalysis(scenario.prompt)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <span>Try This Dilemma</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* MEDIA LOGOS BANNER */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
            Featured In Leading Strategic Publications
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-6 opacity-60 font-black text-slate-500 text-lg tracking-widest">
            <span>FORTUNE</span>
            <span>TECHCRUNCH</span>
            <span>WIRED</span>
            <span>FORBES</span>
          </div>
        </div>
      </section>

    </div>
  );
};
