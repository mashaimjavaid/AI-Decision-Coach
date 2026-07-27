import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DecisionsProvider } from './context/DecisionsContext';
import { PageView } from './types';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { LandingHomeShell } from './components/LandingHomeShell';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { HistoryPage } from './pages/HistoryPage';
import { StartAnalysisPage } from './pages/StartAnalysisPage';
import { ContactPage } from './pages/ContactPage';
import { ProfilePage } from './pages/ProfilePage';
import { ResultsPage } from './pages/ResultsPage';

function AppContent() {
  const { isLoggedIn } = useAuth();
  
  // Current view state
  const [currentPage, setCurrentPage] = useState<PageView>(() => {
    return isLoggedIn ? 'home' : 'landing';
  });

  const [selectedDecisionId, setSelectedDecisionId] = useState<string | null>('case-492');
  const [initialPrompt, setInitialPrompt] = useState<string>('');

  // Handle route protection when auth status changes
  useEffect(() => {
    if (!isLoggedIn && (currentPage === 'history' || currentPage === 'analyze' || currentPage === 'profile' || currentPage === 'results' || currentPage === 'home')) {
      setCurrentPage('login');
    }
  }, [isLoggedIn, currentPage]);

  const handleNavigate = (page: PageView, promptText?: string) => {
    if (promptText) {
      setInitialPrompt(promptText);
    }

    // Auth Protection Check
    if (!isLoggedIn && (page === 'history' || page === 'analyze' || page === 'profile' || page === 'results')) {
      setCurrentPage('login');
      return;
    }

    if (page === 'landing' && isLoggedIn) {
      setCurrentPage('home');
      return;
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDecision = (id: string) => {
    setSelectedDecisionId(id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Unified Header Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Page Views */}
      <main className="flex-1">
        {currentPage === 'landing' && (
          <LandingHomeShell isLoggedIn={false} onNavigate={handleNavigate} />
        )}

        {currentPage === 'home' && (
          <LandingHomeShell isLoggedIn={true} onNavigate={handleNavigate} />
        )}

        {currentPage === 'how-it-works' && (
          <HowItWorksPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'login' && (
          <LoginPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'register' && (
          <RegisterPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'history' && (
          <HistoryPage onNavigate={handleNavigate} onSelectDecision={handleSelectDecision} />
        )}

        {currentPage === 'analyze' && (
          <StartAnalysisPage
            initialPrompt={initialPrompt}
            onNavigate={handleNavigate}
            onSelectDecision={handleSelectDecision}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'profile' && (
          <ProfilePage onNavigate={handleNavigate} />
        )}

        {currentPage === 'results' && (
          <ResultsPage decisionId={selectedDecisionId} onNavigate={handleNavigate} />
        )}
      </main>

      {/* Unified Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <DecisionsProvider>
        <AppContent />
      </DecisionsProvider>
    </AuthProvider>
  );
}
