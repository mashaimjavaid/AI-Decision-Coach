import React, { useState } from 'react';
import { useDecisions } from '../context/DecisionsContext';
import { PageView } from '../types';
import { ArrowLeft, Share2, Download, CheckCircle2, AlertTriangle, Sparkles, Scale, Check, Copy } from 'lucide-react';

interface ResultsPageProps {
  decisionId: string | null;
  onNavigate: (page: PageView) => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ decisionId, onNavigate }) => {
  const { decisions, getDecisionById, toggleNextStep } = useDecisions();
  const [copiedShare, setCopiedShare] = useState(false);

  // Default to first decision if no ID passed
  const currentCase = (decisionId ? getDecisionById(decisionId) : null) || decisions[0];

  if (!currentCase) {
    return (
      <div className="bg-slate-50 min-h-screen py-20 text-center">
        <h2 className="text-xl font-bold text-slate-900">Decision Analysis Not Found</h2>
        <button
          onClick={() => onNavigate('history')}
          className="mt-4 bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
        >
          Return to History
        </button>
      </div>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 font-sans print:bg-white print:py-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <button
            onClick={() => onNavigate('history')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 px-3.5 py-2 rounded-xl transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to History</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 px-3.5 py-2 rounded-xl transition-all"
            >
              {copiedShare ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedShare ? 'Copied Link!' : 'Share'}</span>
            </button>

            <button
              onClick={handleExportPDF}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl transition-all shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>

        {/* Case Title Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              DECISION CASE #{currentCase.caseNumber || 492}
            </span>
            <span className="text-xs font-bold text-slate-400">
              {currentCase.createdAt}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {currentCase.title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
            "{currentCase.rawInput}"
          </p>
        </div>

        {/* Grid Section: Primary Goals & Recommendation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Primary Goals & Logic Tags (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Goals Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm border-b border-slate-100 pb-3">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Primary Goals</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {currentCase.goal}
                </p>
              </div>

              {/* Tags */}
              <div className="pt-2 border-t border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">DECISION LOGIC TAGS</p>
                <div className="flex flex-wrap gap-1.5">
                  {currentCase.tags?.map((tag, idx) => (
                    <span key={idx} className="text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Steps Checklist Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm border-b border-slate-100 pb-3">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Next Steps Action Plan</span>
              </div>

              <div className="space-y-2.5">
                {currentCase.nextSteps?.map((step, idx) => (
                  <div
                    key={idx}
                    onClick={() => toggleNextStep(currentCase.id, idx)}
                    className={`flex items-start gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
                      step.completed
                        ? 'bg-emerald-50/60 border-emerald-200 text-slate-500 line-through'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={step.completed}
                      onChange={() => {}} // handled by div click
                      className="mt-0.5 h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded cursor-pointer"
                    />
                    <span className="text-xs font-semibold leading-relaxed">{step.text}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Coach's Recommendation Box (7 cols) */}
          <div className="lg:col-span-7 bg-blue-50/80 border border-blue-200 p-6 sm:p-8 rounded-3xl shadow-xs space-y-6">
            
            <div className="flex items-center justify-between border-b border-blue-200/80 pb-3">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Coach's Recommendation</span>
              </div>
              <span className="text-xs font-bold bg-blue-600 text-white px-2.5 py-0.5 rounded-full">
                {currentCase.confidenceScore || 89}% Match
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-blue-950 tracking-tight">
                {currentCase.recommendation?.primaryChoice}
              </h2>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-3">
                {currentCase.recommendation?.reasoning}
              </p>
            </div>

            {/* Key Insight Box */}
            <div className="p-4 rounded-2xl bg-white border border-blue-200 shadow-2xs space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">KEY INSIGHT</p>
              <p className="text-xs text-slate-800 leading-relaxed font-medium">
                {currentCase.recommendation?.keyInsight}
              </p>
            </div>

          </div>

        </div>

        {/* Factor Comparison Table */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
              <Scale className="w-5 h-5 text-blue-600" />
              <span>Factor Comparison Matrix</span>
            </div>
            <span className="text-xs text-slate-400 font-medium">
              Side-by-side criteria evaluation
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px] tracking-wider border-y border-slate-200/80">
                  <th className="py-3 px-4">Criteria</th>
                  <th className="py-3 px-4 text-blue-700">{currentCase.options?.[0] || 'Option A'}</th>
                  <th className="py-3 px-4 text-slate-700">{currentCase.options?.[1] || 'Option B'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {currentCase.comparisonTable?.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.factor}</td>
                    <td className="py-3.5 px-4 text-blue-900 bg-blue-50/30">{row.optionA}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.optionB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side-by-Side Pros & Cons Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Option A Pros & Cons */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-base pb-3 border-b border-slate-100">
              {currentCase.options?.[0] || 'Option A'} Analysis
            </h3>

            <div className="space-y-3">
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">PROS</p>
              <ul className="space-y-2">
                {currentCase.pros?.optionA?.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs font-bold text-red-600 uppercase tracking-wider pt-3 border-t border-slate-100">CONS</p>
              <ul className="space-y-2">
                {currentCase.cons?.optionA?.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Option B Pros & Cons */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-base pb-3 border-b border-slate-100">
              {currentCase.options?.[1] || 'Option B'} Analysis
            </h3>

            <div className="space-y-3">
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">PROS</p>
              <ul className="space-y-2">
                {currentCase.pros?.optionB?.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs font-bold text-red-600 uppercase tracking-wider pt-3 border-t border-slate-100">CONS</p>
              <ul className="space-y-2">
                {currentCase.cons?.optionB?.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Caution & Risk Factors Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-red-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-red-800 font-bold text-base border-b border-slate-100 pb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span>Caution & Risk Factors</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentCase.risks?.map((risk, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-red-50/60 border border-red-200/80 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-red-900 text-xs">{risk.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    risk.impact === 'High' ? 'bg-red-200 text-red-800' : 'bg-amber-200 text-amber-900'
                  }`}>
                    {risk.impact} Impact
                  </span>
                </div>
                <p className="text-xs text-red-950/80 leading-relaxed pt-1">
                  {risk.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Career Landscape / Summary Banner */}
        <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-xl space-y-2">
          <h3 className="text-lg font-bold">Decision Trajectory Forecast</h3>
          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
            Our AI model dynamically projects your multi-variable trajectory over the next 3 to 5 years based on market trends and weighted priorities.
          </p>
        </div>

      </div>
    </div>
  );
};
