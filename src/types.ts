export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  title?: string;
  phone?: string;
  location?: string;
  memberSince?: string;
  plan?: string;
  avatarUrl?: string;
}

export interface ComparisonFactor {
  factor: string;
  optionA: string;
  optionB: string;
}

export interface OptionProsCons {
  optionA: string[];
  optionB: string[];
}

export interface DecisionRisk {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface Recommendation {
  primaryChoice: string;
  reasoning: string;
  keyInsight: string;
}

export interface DecisionCase {
  id: string;
  caseNumber: number;
  uid: string;
  title: string;
  createdAt: string;
  category: 'STRATEGIC' | 'FINANCIAL' | 'OPERATIONAL' | 'CAREER' | 'PERSONAL';
  rawInput: string;
  goal: string;
  options: string[];
  factors: string[];
  tags: string[];
  comparisonTable: ComparisonFactor[];
  pros: OptionProsCons;
  cons: OptionProsCons;
  risks: DecisionRisk[];
  recommendation: Recommendation;
  nextSteps: { text: string; completed: boolean }[];
  confidenceScore?: number;
}

export type PageView =
  | 'landing'
  | 'home'
  | 'how-it-works'
  | 'login'
  | 'register'
  | 'history'
  | 'analyze'
  | 'contact'
  | 'profile'
  | 'results';
