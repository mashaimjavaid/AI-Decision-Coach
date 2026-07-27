import React from 'react';
import { useAuth } from '../context/AuthContext';
import { PageView } from '../types';
import { Compass, Lock, User, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { isLoggedIn, user } = useAuth();

  const handleHomeClick = () => {
    if (isLoggedIn) {
      onNavigate('home');
    } else {
      onNavigate('landing');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={handleHomeClick}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 text-lg tracking-tight leading-none group-hover:text-blue-600 transition-colors">
              AI Decision Coach
            </span>
            <span className="text-[10px] text-slate-500 font-medium tracking-wide uppercase mt-0.5">
              Powered by Gemini
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 sm:gap-2">
          {/* Home Link */}
          <button
            onClick={handleHomeClick}
            disabled={!isLoggedIn && currentPage === 'landing'}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
              (currentPage === 'home' || currentPage === 'landing')
                ? 'text-blue-600 bg-blue-50/80 font-semibold'
                : !isLoggedIn
                ? 'text-slate-400 cursor-not-allowed hover:bg-slate-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
            title={!isLoggedIn ? 'You are currently on the Landing Page' : 'Go to Home'}
          >
            Home
          </button>

          {/* How It Works Link */}
          <button
            onClick={() => onNavigate('how-it-works')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 'how-it-works'
                ? 'text-blue-600 bg-blue-50/80 font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            How It Works
          </button>

          {/* History Link */}
          {isLoggedIn ? (
            <button
              onClick={() => onNavigate('history')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'history'
                  ? 'text-blue-600 bg-blue-50/80 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              History
            </button>
          ) : (
            <div className="relative group">
              <button
                disabled
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-400 cursor-not-allowed flex items-center gap-1.5 opacity-60 bg-slate-50/50"
              >
                <span>History</span>
                <Lock className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {/* Tooltip for disabled state */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 hidden group-hover:block bg-slate-900 text-white text-[11px] font-medium py-1 px-2.5 rounded shadow-lg whitespace-nowrap z-50 pointer-events-none">
                Login required to view history
              </div>
            </div>
          )}

          {/* Contact Link */}
          <button
            onClick={() => onNavigate('contact')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 'contact'
                ? 'text-blue-600 bg-blue-50/80 font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Action CTAs */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => onNavigate('analyze')}
                className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start Analysis</span>
              </button>

              <button
                onClick={() => onNavigate('profile')}
                className={`flex items-center gap-2 p-1 rounded-full border transition-all ${
                  currentPage === 'profile'
                    ? 'border-blue-600 ring-2 ring-blue-100'
                    : 'border-slate-200 hover:border-blue-400'
                }`}
                title="Profile Settings"
              >
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                    <User className="w-4 h-4" />
                  </div>
                )}
                <span className="hidden lg:inline text-xs font-semibold text-slate-700 pr-1.5">
                  {user?.name.split(' ')[0]}
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onNavigate('login')}
                className="text-slate-600 hover:text-slate-900 text-sm font-medium px-3 py-2 rounded-lg hover:bg-slate-100/60 transition-colors"
              >
                Log In
              </button>
              <button
                onClick={() => onNavigate('login')}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98]"
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
