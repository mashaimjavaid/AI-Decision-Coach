import React, { createContext, useContext, useState, useEffect } from 'react';
import { DecisionCase } from '../types';

interface DecisionsContextType {
  decisions: DecisionCase[];
  addDecision: (newCase: DecisionCase) => void;
  getDecisionById: (id: string) => DecisionCase | undefined;
  toggleNextStep: (decisionId: string, stepIndex: number) => void;
  deleteDecision: (id: string) => void;
}

const DecisionsContext = createContext<DecisionsContextType | undefined>(undefined);

const DECISIONS_STORAGE_KEY = 'ai_decision_coach_cases';

const sampleDecisions: DecisionCase[] = [
  {
    id: 'case-492',
    caseNumber: 492,
    uid: 'usr_alex_492',
    title: 'Job Offer A vs. Job Offer B',
    createdAt: 'Oct 24, 2023',
    category: 'CAREER',
    rawInput: 'Should I accept Job Offer A (Senior PM at high growth startup, hybrid) or Job Offer B (Lead PM at enterprise corp, higher base, remote)?',
    goal: 'Maximize career growth in Senior Product Management while maintaining balance with long-term financial targets and family commitments.',
    options: ['Job Offer A (Startup Hybrid)', 'Job Offer B (Enterprise Remote)'],
    factors: ['Base Salary', 'Remote Policy', 'Equity / Bonus', 'Team Maturity'],
    tags: ['High Growth Potential', 'Risk Balanced', 'Data-Backed', 'Family Centric'],
    comparisonTable: [
      { factor: 'Base Salary', optionA: '$165,000', optionB: '$172,000' },
      { factor: 'Remote Policy', optionA: '3 Days Home (Hybrid)', optionB: 'Full In-Office / Remote Hybrid' },
      { factor: 'Equity / Bonus', optionA: '15,000 Units (4yr vesting)', optionB: '$20k Sign-on Bonus' },
      { factor: 'Team Maturity', optionA: 'High (Established Lead)', optionB: 'Low (Start-up Phase)' }
    ],
    pros: {
      optionA: [
        'Flexible hybrid schedule with predictable remote days',
        'High long-term equity value in established brand',
        'Strong prestige and executive visibility'
      ],
      optionB: [
        'Superior immediate cash flow and sign-on bonus',
        'Rapid title advancement potential',
        'Exciting early-stage product ownership'
      ]
    },
    cons: {
      optionA: [
        'Slower promotion cycle due to fixed corporate structure',
        'Lower base salary than Option B by $7,000/yr'
      ],
      optionB: [
        'Zero remote work flexibility guaranteed long-term',
        'High burnout probability due to small team size',
        'Uncertain runway and funding volatility'
      ]
    },
    risks: [
      {
        title: 'Burnout Risk (Offer B)',
        description: 'The early-stage culture in Offer B poses a significant risk to your stated goal of work-life balance.',
        impact: 'High'
      },
      {
        title: 'Financial Opportunity Cost',
        description: 'Choosing Offer A means foregoing $7,000 in annual base salary, though equity upside mitigates this.',
        impact: 'Medium'
      }
    ],
    recommendation: {
      primaryChoice: 'Primary Choice: Job Offer A',
      reasoning: 'Job Offer A aligns more closely with your long-term career trajectory (87% alignment) compared to Offer B (64%). While Offer B provides a higher immediate cash bonus, Offer A\'s equity package and remote flexibility offer superior long-term stability and life satisfaction.',
      keyInsight: 'Choosing Offer A results in an estimated 15 additional free hours per month due to hybrid policy, which supports your work-life balance goal more effectively than the slight salary bump in Offer B.'
    },
    nextSteps: [
      { text: 'Confirm commute times and remote schedule details for Option A', completed: true },
      { text: 'Request comprehensive health benefits and 401(k) summary', completed: false },
      { text: 'Send formal acceptance letter and negotiate start date', completed: false }
    ],
    confidenceScore: 89
  },
  {
    id: 'case-488',
    caseNumber: 488,
    uid: 'usr_alex_492',
    title: 'SaaS Vendor Migration',
    createdAt: 'Oct 12, 2023',
    category: 'FINANCIAL',
    rawInput: 'Evaluating switching our enterprise CRM system to an open-architecture SaaS platform.',
    goal: 'Reduce operating overhead by 25% while streamlining integration with internal analytics stack.',
    options: ['Migrate to New SaaS Vendor', 'Retain Legacy CRM System'],
    factors: ['Migration Cost', 'Downtime Risk', 'Annual Subscription', 'API Customization'],
    tags: ['Cost Efficiency', 'Operational Audit'],
    comparisonTable: [
      { factor: 'Annual Cost', optionA: '$42,000/yr', optionB: '$68,000/yr' },
      { factor: 'Migration Effort', optionA: '3 Weeks Setup', optionB: 'Zero Effort' },
      { factor: 'API Support', optionA: 'REST + GraphQL Native', optionB: 'Legacy SOAP' }
    ],
    pros: {
      optionA: ['38% immediate cost reduction annually', 'Modern GraphQL native integration'],
      optionB: ['Zero transition risk or data re-mapping required', 'Staff already trained']
    },
    cons: {
      optionA: ['2 days scheduled downtime during database sync', 'Requires staff retraining'],
      optionB: ['Higher annual cost and restricted API scalability']
    },
    risks: [
      {
        title: 'Data Ingestion Bottleneck',
        description: 'Large legacy records require strict schema validation before migration.',
        impact: 'Medium'
      }
    ],
    recommendation: {
      primaryChoice: 'Migrate to New SaaS Vendor',
      reasoning: 'The $26,000 annual recurring savings pays off the migration setup cost within 4 months while vastly improving integration capabilities.',
      keyInsight: 'Timing the migration over a holiday weekend minimizes operational downtime impact.'
    },
    nextSteps: [
      { text: 'Schedule technical audit with vendor engineering team', completed: true },
      { text: 'Export schema mapping from legacy database', completed: true },
      { text: 'Initiate sandbox environment testing', completed: false }
    ],
    confidenceScore: 94
  },
  {
    id: 'case-475',
    caseNumber: 475,
    uid: 'usr_alex_492',
    title: 'Quarterly Hiring Plan',
    createdAt: 'Sep 28, 2023',
    category: 'STRATEGIC',
    rawInput: 'Deciding whether to expand the internal engineering team or hire a specialized external agency.',
    goal: 'Accelerate product roadmap delivery by Q1 while preserving engineering culture.',
    options: ['In-House Expansion (3 Devs)', 'Specialized External Agency'],
    factors: ['Time to Onboard', 'Cost per Sprint', 'Code Quality Control', 'Long-Term Retention'],
    tags: ['Strategic Growth', 'Resource Planning'],
    comparisonTable: [
      { factor: 'Time to First Commit', optionA: '60 Days (Hiring Pipeline)', optionB: '7 Days (Immediate)' },
      { factor: 'Monthly Burn Rate', optionA: '$35,000/mo', optionB: '$48,000/mo' },
      { factor: 'Long-Term IP Ownership', optionA: '100% In-House', optionB: 'Contractual Transfer' }
    ],
    pros: {
      optionA: ['Builds durable core IP and company culture', '27% cheaper long-term per developer'],
      optionB: ['Zero recruiting lead time, can start sprint next week']
    },
    cons: {
      optionA: ['Hiring delay risks missing Q1 target release'],
      optionB: ['Higher burn rate and agency offboarding overhead later']
    },
    risks: [
      {
        title: 'Recruiting Delay Risk',
        description: 'Technical talent scarcity could stretch hiring pipeline past 90 days.',
        impact: 'High'
      }
    ],
    recommendation: {
      primaryChoice: 'Hybrid Approach: Contract Agency for Q1 sprint while building In-House pipeline',
      reasoning: 'Engaging agency for 60 days solves immediate Q1 deadline while in-house recruiters source permanent hires.',
      keyInsight: 'Blended model gives speed without forfeiting long-term talent retention.'
    },
    nextSteps: [
      { text: 'Finalize agency Scope of Work contract', completed: true },
      { text: 'Open internal job requisitions with HR', completed: true }
    ],
    confidenceScore: 88
  }
];

export const DecisionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [decisions, setDecisions] = useState<DecisionCase[]>(() => {
    try {
      const saved = localStorage.getItem(DECISIONS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : sampleDecisions;
    } catch {
      return sampleDecisions;
    }
  });

  useEffect(() => {
    localStorage.setItem(DECISIONS_STORAGE_KEY, JSON.stringify(decisions));
  }, [decisions]);

  const addDecision = (newCase: DecisionCase) => {
    setDecisions((prev) => [newCase, ...prev]);
  };

  const getDecisionById = (id: string) => {
    return decisions.find((d) => d.id === id);
  };

  const toggleNextStep = (decisionId: string, stepIndex: number) => {
    setDecisions((prev) =>
      prev.map((dec) => {
        if (dec.id === decisionId) {
          const updatedSteps = dec.nextSteps.map((step, idx) =>
            idx === stepIndex ? { ...step, completed: !step.completed } : step
          );
          return { ...dec, nextSteps: updatedSteps };
        }
        return dec;
      })
    );
  };

  const deleteDecision = (id: string) => {
    setDecisions((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <DecisionsContext.Provider value={{ decisions, addDecision, getDecisionById, toggleNextStep, deleteDecision }}>
      {children}
    </DecisionsContext.Provider>
  );
};

export const useDecisions = () => {
  const context = useContext(DecisionsContext);
  if (!context) {
    throw new Error('useDecisions must be used within a DecisionsProvider');
  }
  return context;
};
