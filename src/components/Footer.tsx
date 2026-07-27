import React from 'react';
import { Compass } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate?: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Brand Logo & Mission */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold tracking-tight text-base">
                AI Decision Coach
              </span>
              <p className="text-xs text-slate-400 mt-0.5">
                Think Smarter. Decide with Confidence.
              </p>
            </div>
          </div>

          {/* Quick Legal & Support Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
            <button 
              onClick={() => onNavigate?.('contact')} 
              className="hover:text-blue-400 transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => onNavigate?.('contact')} 
              className="hover:text-blue-400 transition-colors"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => onNavigate?.('contact')} 
              className="hover:text-blue-400 transition-colors"
            >
              Cookie Policy
            </button>
            <button 
              onClick={() => onNavigate?.('contact')} 
              className="hover:text-blue-400 transition-colors"
            >
              Contact Support
            </button>
          </div>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 AI Decision Coach. All rights reserved.</p>
          <p className="text-[11px] text-slate-500 text-center sm:text-right">
            Empowering data-driven decisions with advanced multi-variable Gemini AI logic.
          </p>
        </div>
      </div>
    </footer>
  );
};
