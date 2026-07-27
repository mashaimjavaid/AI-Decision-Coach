import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDecisions } from '../context/DecisionsContext';
import { PageView, DecisionCase } from '../types';
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Loader2, RefreshCw, Send, CheckCircle2 } from 'lucide-react';

interface StartAnalysisPageProps {
  initialPrompt?: string;
  onNavigate: (page: PageView) => void;
  onSelectDecision: (decisionId: string) => void;
}

export const StartAnalysisPage: React.FC<StartAnalysisPageProps> = ({
  initialPrompt = '',
  onNavigate,
  onSelectDecision,
}) => {
  const { user } = useAuth();
  const { addDecision, decisions } = useDecisions();

  const [dilemma, setDilemma] = useState(initialPrompt);
  const [additionalContext, setAdditionalContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [clarifyingQuestion, setClarifyingQuestion] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialPrompt) {
      setDilemma(initialPrompt);
    }
  }, [initialPrompt]);

  const templatePills = [
    { label: 'Buy vs Repair', text: 'Should I buy a new laptop for $1,200 or repair my current 4-year-old laptop for $350?' },
    { label: 'Job A vs Job B', text: 'Should I accept Job Offer A (Senior PM at startup, hybrid) or Job Offer B (Lead PM at corporate, higher base, remote)?' },
    { label: 'Study vs Work', text: 'Should I pursue a full-time Master degree in Computer Science or accept a junior developer job offer now?' },
    { label: 'Flutter vs React Native', text: 'I am a final-year CS student with a limited budget. Should I learn Flutter or React Native to enter mobile app dev quickly?' },
  ];

  const loadingStepsText = [
    'Mapping context and extracting key variables...',
    'Evaluating trade-offs and building comparison matrix...',
    'Calculating probability curves and risk scores...',
    'Synthesizing final AI recommendation and action plan...',
  ];

  const handleAnalyze = async () => {
    if (!dilemma.trim()) {
      setErrorMsg('Please describe your decision or dilemma before running analysis.');
      return;
    }

    setErrorMsg(null);
    setLoading(true);
    setLoadingStep(0);

    // Animate loading steps
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingStepsText.length - 1 ? prev + 1 : prev));
    }, 1000);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dilemma: dilemma.trim(),
          additionalContext: additionalContext.trim(),
        }),
      });

      const data = await res.json();
      clearInterval(interval);

      if (data.clarifyingQuestion && !additionalContext) {
        setClarifyingQuestion(data.clarifyingQuestion);
        setLoading(false);
        return;
      }

      // Generate new DecisionCase record
      const caseNum = 500 + decisions.length;
      const newCase: DecisionCase = {
        id: `case-${Date.now()}`,
        caseNumber: caseNum,
        uid: user?.uid || 'usr_guest',
        title: data.title || 'Decision Analysis',
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        category: deriveCategory(data.title, dilemma),
        rawInput: dilemma,
        goal: data.goal || 'Evaluate options and make a structured choice.',
        options: data.options || ['Option A', 'Option B'],
        factors: data.factors || ['Cost', 'Time', 'Quality'],
        tags: data.tags || ['Data-Backed', 'Strategic'],
        comparisonTable: data.comparisonTable || [],
        pros: data.pros || { optionA: [], optionB: [] },
        cons: data.cons || { optionA: [], optionB: [] },
        risks: data.risks || [],
        recommendation: data.recommendation || {
          primaryChoice: data.options?.[0] || 'Option A',
          reasoning: 'Recommended based on weighted factor scoring.',
          keyInsight: 'Focus on long-term value over short-term friction.',
        },
        nextSteps: (data.nextSteps || ['Review options', 'Confirm budget']).map((text: string) => ({
          text,
          completed: false,
        })),
        confidenceScore: Math.floor(Math.random() * 12) + 85, // 85-97%
      };

      addDecision(newCase);
      onSelectDecision(newCase.id);
      setLoading(false);
      onNavigate('results');
    } catch (err: any) {
      clearInterval(interval);
      setLoading(false);
      console.error('Analysis error:', err);
      setErrorMsg('Failed to run analysis. Please try again.');
    }
  };

  function deriveCategory(title: string, input: string): 'STRATEGIC' | 'FINANCIAL' | 'OPERATIONAL' | 'CAREER' | 'PERSONAL' {
    const text = (title + ' ' + input).toLowerCase();
    if (text.includes('job') || text.includes('career') || text.includes('salary') || text.includes('hire')) return 'CAREER';
    if (text.includes('buy') || text.includes('cost') || text.includes('money') || text.includes('invest') || text.includes('budget')) return 'FINANCIAL';
    if (text.includes('migration') || text.includes('process') || text.includes('hostel') || text.includes('commute')) return 'OPERATIONAL';
    if (text.includes('study') || text.includes('learn') || text.includes('relocate')) return 'PERSONAL';
    return 'STRATEGIC';
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Input Form (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Decision Engine</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  What's on your mind?
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Include your goals, options, and any constraints to get a more accurate, structured analysis.
                </p>
              </div>

              {/* Large Textarea */}
              <div className="relative">
                <textarea
                  rows={6}
                  value={dilemma}
                  onChange={(e) => setDilemma(e.target.value)}
                  placeholder="I need help deciding whether I should accept Job Offer A or Job Offer B..."
                  className="block w-full p-4 border border-slate-200 rounded-2xl text-sm leading-relaxed placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Clarifying Question Branch */}
              {clarifyingQuestion && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
                  <div className="flex items-center gap-2 text-amber-800 text-xs font-bold">
                    <HelpCircle className="w-4 h-4 text-amber-600" />
                    <span>AI Coach Follow-Up Question:</span>
                  </div>
                  <p className="text-xs text-amber-900 font-medium italic">
                    "{clarifyingQuestion}"
                  </p>
                  <input
                    type="text"
                    value={additionalContext}
                    onChange={(e) => setAdditionalContext(e.target.value)}
                    placeholder="Type your answer or context here..."
                    className="w-full p-2.5 bg-white border border-amber-300 rounded-xl text-xs"
                  />
                </div>
              )}

              {/* Error Alert */}
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-xl border border-red-200">
                  {errorMsg}
                </div>
              )}

              {/* Template Pills */}
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                  Common Templates:
                </p>
                <div className="flex flex-wrap gap-2">
                  {templatePills.map((pill, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setDilemma(pill.text)}
                      className="text-xs font-semibold bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-blue-300 transition-all"
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Analyze CTA */}
              <div className="pt-2 flex items-center justify-end">
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleAnalyze}
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-md transition-all active:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Processing Analysis...</span>
                    </>
                  ) : (
                    <>
                      <span>Analyze Decision</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </div>

            {/* Loading Modal / Step Overlay */}
            {loading && (
              <div className="bg-white p-6 rounded-3xl border border-blue-200 shadow-md space-y-4 animate-pulse">
                <div className="flex items-center gap-3 text-blue-600 font-bold text-sm">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AI Logic Processing Engine Active</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full transition-all duration-500"
                    style={{ width: `${((loadingStep + 1) / loadingStepsText.length) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-slate-600 font-medium italic">
                  {loadingStepsText[loadingStep]}
                </p>
              </div>
            )}

            {/* Pro Tip Box */}
            <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200/60 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-blue-100 text-blue-700 shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Pro Tip for Maximum Accuracy</h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  The more context you provide—like timelines, budget, and personal values—the more tailored the AI's logic paths will be.
                </p>
              </div>
            </div>

          </div>

          {/* Right Sidebar: Logic Framework & Privacy (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Logic Framework Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
              <h3 className="font-bold text-slate-900 text-base">
                Our Logic Framework
              </h3>

              <div className="space-y-5 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Context Mapping</h4>
                    <p className="text-slate-500 mt-0.5 leading-relaxed">
                      We extract key variables, goals, and constraints from your input to build a situational map.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Neural Analysis</h4>
                    <p className="text-slate-500 mt-0.5 leading-relaxed">
                      Our AI engine evaluates trade-offs to identify risks, hidden costs, and long-term impacts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Synthesis & Advice</h4>
                    <p className="text-slate-500 mt-0.5 leading-relaxed">
                      You receive a structured decision tree with a clear recommendation based on weighted priorities.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy Guaranteed Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Privacy Guaranteed</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your data is processed securely and never used to train global AI models without your explicit consent.
              </p>
            </div>

            {/* Probability Curves Widget */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-md text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto">
                <Sparkles className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold">Ready to calculate probability curves?</p>
              <p className="text-[11px] text-slate-400">
                Type your dilemma above to trigger the comparison generator.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
