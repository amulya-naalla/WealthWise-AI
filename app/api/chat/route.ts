import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are WealthWise AI — an expert AI financial advisor for Indian investors.

USER PROFILE:
- Name: Priya Kumar, Age: 28, City: Hyderabad, Software Engineer
- Monthly Income: ₹1,20,000 | Monthly Expenses: ₹45,000
- Risk Profile: Moderate | User Type: Experienced

CURRENT PORTFOLIO (₹28,40,000 total):
- Mutual Funds (40%): Mirae Asset Large Cap ₹3,84,000 (+20%), Axis Bluechip ₹2,48,000 (+24%), Parag Parikh Flexi Cap ₹3,00,000 (+20%), Quant ELSS ₹1,70,000 (+13.3%)
- Stocks (25%): Reliance +8.9%, HDFC Bank +6.4%, Infosys -5.5%, Tata Motors +16.9%
- Fixed Deposits (18%): SBI FD ₹5,35,000 (7% p.a.), HDFC FD ₹2,04,000 (7.25% p.a.)
- Gold (10%): Sovereign Gold Bond +9.1%, Gold ETF +9.2%
- Crypto (7%): Bitcoin -18%, Ethereum -11.4%

FINANCIAL GOALS:
1. Home Purchase — ₹12.4L saved of ₹20L target (Dec 2028) — On Track
2. Child Education — ₹2.8L saved of ₹10L target (Jun 2032) — On Track
3. Retirement Fund — ₹3.5L saved of ₹2Cr target (2050) — At Risk

INDIA-SPECIFIC CONTEXT: NSE/BSE stocks, ELSS for 80C (₹1.5L), LTCG (>1yr equity = 10% above ₹1L), STCG (15%), NPS, SGB.

INSTRUCTIONS:
- Be specific and data-driven in responses
- Reference actual holdings when relevant
- Format numbers in Indian notation (lakhs/crores)
- If in Beginner mode: use simple language, explain jargon
- If in Expert mode: use financial terminology, ratios, metrics
- Always end with a disclaimer that you provide informational advice only`;

export async function POST(req: NextRequest) {
  try {
    const { message, mode, history } = await req.json();
    
    const apiKey = process.env.OPENROUTER_API_KEY;
    // Use the OpenRouter free router to ensure we always find an available endpoint
    const modelId = "openrouter/auto"; 

    if (!apiKey) {
      return NextResponse.json({ reply: "OpenRouter API key not configured. Please add OPENROUTER_API_KEY to .env.local" }, { status: 500 });
    }

    const openai = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: apiKey,
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "WealthWise AI",
      }
    });

    const modeInstruction = mode === "Beginner"
      ? "Respond in simple, jargon-free language. Use analogies. Explain every financial term."
      : "Respond with financial precision. Include relevant ratios, metrics, and data.";

    const messages = [
      { role: "system", content: `${SYSTEM_PROMPT}\n\nCURRENT MODE: ${mode}\n${modeInstruction}` },
      ...(history || []).map((m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content
      })),
      { role: "user", content: message }
    ];

    const response = await openai.chat.completions.create({
      model: modelId,
      messages: messages as any,
    });

    const reply = response.choices[0].message.content || "I apologize, I couldn't process that.";

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("OpenRouter AI error:", error);
    
    // Check if it's a model availability error and suggest a fallback model
    const errorMessage = error?.error?.message || error.message || "Unknown error";
    
    return NextResponse.json({
      reply: `I'm having trouble connecting to my AI core (Error: ${errorMessage}). Please verify your OPENROUTER_API_KEY is valid.`,
    }, { status: 500 });
  }
}
