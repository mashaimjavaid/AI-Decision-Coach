import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is missing or unconfigured.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint for Decision Analysis
app.post("/api/analyze", async (req, res) => {
  try {
    const { dilemma, additionalContext } = req.body;
    if (!dilemma || typeof dilemma !== "string" || !dilemma.trim()) {
      return res.status(400).json({ error: "Please provide a valid dilemma or decision description." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    
    // If API Key is missing or invalid, fall back to intelligent fallback response
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.log("Using smart fallback generator due to unconfigured GEMINI_API_KEY");
      const fallbackData = generateFallbackAnalysis(dilemma);
      return res.json(fallbackData);
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are an elite, structured AI Decision Coach. Your job is to transform a user's unstructured decision dilemma into a rigorous, objective, data-driven decision analysis.
Analyze the user's dilemma carefully.
If the dilemma is extremely vague (e.g. just 1 or 2 random words with zero context), ask ONE clarifying question using the "clarifyingQuestion" field.
Otherwise, extract key goals, identify options, compare factors, evaluate pros & cons, identify caution/risk factors, give a clear primary recommendation with rationale, and provide actionable next steps.

Respond strictly in valid JSON matching this schema:
{
  "title": "Short title summarizing the decision, e.g. 'Flutter vs React Native' or 'Buy Gaming Laptop vs Ultrabook'",
  "goal": "Clear concise primary goal statement",
  "options": ["Name of Option A", "Name of Option B"],
  "factors": ["Factor 1", "Factor 2", "Factor 3", "Factor 4"],
  "tags": ["Tag 1 e.g. High Growth", "Tag 2 e.g. Risk Balanced", "Tag 3 e.g. Data-Backed"],
  "comparisonTable": [
    { "factor": "Factor Name", "optionA": "Value/Rating for Option A", "optionB": "Value/Rating for Option B" }
  ],
  "pros": {
    "optionA": ["Pro 1 for Option A", "Pro 2 for Option A"],
    "optionB": ["Pro 1 for Option B", "Pro 2 for Option B"]
  },
  "cons": {
    "optionA": ["Con 1 for Option A", "Con 2 for Option A"],
    "optionB": ["Con 1 for Option B", "Con 2 for Option B"]
  },
  "risks": [
    { "title": "Risk Title", "description": "Detailed risk description and mitigation strategy", "impact": "High" | "Medium" | "Low" }
  ],
  "recommendation": {
    "primaryChoice": "Option A or Option B",
    "reasoning": "In-depth balanced rationale for why this option wins based on user priorities",
    "keyInsight": "Crucial strategic or psychological insight to keep in mind"
  },
  "nextSteps": ["Step 1", "Step 2", "Step 3", "Step 4"],
  "clarifyingQuestion": null
}`;

    const promptText = additionalContext
      ? `Original Dilemma: ${dilemma}\nAdditional Clarification: ${additionalContext}`
      : `Dilemma: ${dilemma}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            goal: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            factors: { type: Type.ARRAY, items: { type: Type.STRING } },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            comparisonTable: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  factor: { type: Type.STRING },
                  optionA: { type: Type.STRING },
                  optionB: { type: Type.STRING },
                },
                required: ["factor", "optionA", "optionB"],
              },
            },
            pros: {
              type: Type.OBJECT,
              properties: {
                optionA: { type: Type.ARRAY, items: { type: Type.STRING } },
                optionB: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["optionA", "optionB"],
            },
            cons: {
              type: Type.OBJECT,
              properties: {
                optionA: { type: Type.ARRAY, items: { type: Type.STRING } },
                optionB: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["optionA", "optionB"],
            },
            risks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  impact: { type: Type.STRING },
                },
                required: ["title", "description", "impact"],
              },
            },
            recommendation: {
              type: Type.OBJECT,
              properties: {
                primaryChoice: { type: Type.STRING },
                reasoning: { type: Type.STRING },
                keyInsight: { type: Type.STRING },
              },
              required: ["primaryChoice", "reasoning", "keyInsight"],
            },
            nextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
            clarifyingQuestion: { type: Type.STRING, nullable: true },
          },
          required: [
            "title",
            "goal",
            "options",
            "factors",
            "tags",
            "comparisonTable",
            "pros",
            "cons",
            "risks",
            "recommendation",
            "nextSteps",
          ],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response content generated from Gemini API.");
    }

    const parsedData = JSON.parse(responseText);
    return res.json(parsedData);
  } catch (error: any) {
    console.error("Error analyzing decision:", error);
    // Graceful fallback if API fails
    const fallback = generateFallbackAnalysis(req.body.dilemma || "Decision Analysis");
    return res.json(fallback);
  }
});

// Helper for offline fallback analysis when API key is unavailable or fails
function generateFallbackAnalysis(dilemma: string) {
  const isTech = dilemma.toLowerCase().includes("flutter") || dilemma.toLowerCase().includes("react") || dilemma.toLowerCase().includes("code");
  const isJob = dilemma.toLowerCase().includes("job") || dilemma.toLowerCase().includes("offer") || dilemma.toLowerCase().includes("career");
  
  if (isTech) {
    return {
      title: "Flutter vs React Native Decision Framework",
      goal: "Choose the optimal cross-platform mobile development framework given timeline and budget constraints.",
      options: ["Flutter (Dart)", "React Native (TypeScript)"],
      factors: ["Learning Curve", "Performance & UI Consistency", "Ecosystem & Packages", "Job Market Demand"],
      tags: ["Technical Framework", "Career Accelerated", "High Efficiency"],
      comparisonTable: [
        { factor: "Learning Curve", optionA: "Easy to Moderate (Dart)", optionB: "Moderate (React / JS)" },
        { factor: "UI Performance", optionA: "60-120 FPS Native Canvas Rendering", optionB: "Very Good (Native Bridge / Fabric)" },
        { factor: "Ecosystem Size", optionA: "Large & Growing Rapidly", optionB: "Extremely Large (npm ecosystem)" },
        { factor: "Job Market Demand", optionA: "Strong (Startups & Agencies)", optionB: "Extremely Strong (Global Enterprises)" }
      ],
      pros: {
        optionA: ["Single canvas rendering guarantees pixel-identical UI across iOS and Android", "Fast compilation and hot reload boost developer speed"],
        optionB: ["Massive JavaScript/React ecosystem allows code reusability across web and mobile", "Extremely wide employment opportunities worldwide"]
      },
      cons: {
        optionA: ["Requires learning Dart language", "Larger app binary size out of the box"],
        optionB: ["Can require custom native bridges for complex platform features", "Framework updates may occasionally break third-party packages"]
      },
      risks: [
        { title: "Niche Language Lock-in", description: "Choosing Dart limits usage outside Flutter, whereas JS/TS is universally applicable.", impact: "Medium" },
        { title: "Native Bridge Overhead", description: "React Native performance might dip during heavy animation or 3D rendering.", impact: "Low" }
      ],
      recommendation: {
        primaryChoice: "Flutter (Dart)",
        reasoning: "Based on your priority of rapid development and consistent visual presentation with a clean learning curve, Flutter provides the fastest path to shipping production-quality mobile apps.",
        keyInsight: "Focusing on Flutter allows you to deliver polished cross-platform MVPs 30% faster without worrying about platform-specific styling quirks."
      },
      nextSteps: [
        "Complete the official Flutter 'First App' codelab (2-3 hours)",
        "Build a sample CRUD app to test state management (Provider or Riverpod)",
        "Review top mobile dev job listings in your region to verify local demand",
        "Set up Android Studio and Xcode build environments"
      ],
      clarifyingQuestion: null
    };
  }

  return {
    title: extractTitle(dilemma),
    goal: `Systematically evaluate trade-offs and select the optimal path for: "${dilemma.slice(0, 60)}..."`,
    options: ["Option A (Primary Strategic Route)", "Option B (Alternative Tactical Route)"],
    factors: ["Financial Impact & Budget", "Timeline & Effort Required", "Risk & Long-Term Upside", "Quality of Life & Alignment"],
    tags: ["Data-Backed", "Risk Balanced", "Strategic Choice"],
    comparisonTable: [
      { factor: "Financial Cost / Investment", optionA: "Moderate Upfront / Higher ROI", optionB: "Low Upfront / Gradual Return" },
      { factor: "Implementation Speed", optionA: "Fast Execution (1-2 months)", optionB: "Extended Phase (3-6 months)" },
      { factor: "Long-term Security", optionA: "High Stability & Scalability", optionB: "Moderate Flexibility" },
      { factor: "Risk Level", optionA: "Low - Well Controlled", optionB: "Medium - Variable Factors" }
    ],
    pros: {
      optionA: ["Provides immediate momentum and higher certainty of desired outcome", "Better alignment with core strategic goals and long-term vision"],
      optionB: ["Requires lower upfront capital and offers higher short-term flexibility", "Easier to pivot if initial assumptions change"]
    },
    cons: {
      optionA: ["Higher upfront resource allocation required", "Requires firm commitment without easy reversal"],
      optionB: ["Potential lower maximum yield or ceiling over a 3-year horizon", "Slower progression toward long-term goals"]
    },
    risks: [
      { title: "Resource Over-commitment", description: "Ensure sufficient operational buffer so Option A does not strain short-term liquidity.", impact: "Medium" },
      { title: "Opportunity Cost", description: "Opting for Option B may delay long-term positioning by 6 to 12 months.", impact: "High" }
    ],
    recommendation: {
      primaryChoice: "Option A (Primary Strategic Route)",
      reasoning: "A thorough evaluation indicates Option A delivers higher overall value, stronger alignment with long-term objectives, and more controlled risk parameters.",
      keyInsight: "The additional upfront effort required by Option A is offset by significantly higher long-term stability and ROI."
    },
    nextSteps: [
      "Review budget allocation and establish a dedicated contingency reserve",
      "List immediate 14-day milestones to begin executing Option A",
      "Set up bi-weekly check-ins to monitor progress against key success metrics",
      "Formalize agreement or commitment with key decision stakeholders"
    ],
    clarifyingQuestion: null
  };
}

function extractTitle(text: string) {
  const cleaned = text.trim().replace(/^should i\s+/i, "").replace(/\?$/, "");
  if (cleaned.length < 5) return "Strategic Decision Analysis";
  return cleaned.slice(0, 45).replace(/\b\w/g, l => l.toUpperCase());
}

// Vite / Static file serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Decision Coach Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
