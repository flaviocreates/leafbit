import { NextRequest } from "next/server";
import { getClient, getModel, SYSTEM_PROMPT } from "@/lib/openai";
import { getStripe } from "@/lib/stripe";

const GOAL_LABELS: Record<string, string> = {
  lose_weight: "Lose weight",
  maintain: "Maintain current weight",
  gain_muscle: "Gain muscle",
};

const DIET_LABELS: Record<string, string> = {
  none: "No specific preference",
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  high_protein: "High-protein",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { session_id } = body;

    if (!session_id) {
      return Response.json(
        { error: "Payment required." },
        { status: 402 }
      );
    }

    // Verify payment with Stripe
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status !== "paid") {
      return Response.json(
        { error: "Payment not completed." },
        { status: 402 }
      );
    }

    // Extract form data from checkout metadata
    const goal = session.metadata?.goal || "";
    const diet = session.metadata?.diet || "";
    const description = session.metadata?.description || "";

    if (!goal || !GOAL_LABELS[goal]) {
      return Response.json(
        { error: "Invalid session data." },
        { status: 400 }
      );
    }
    if (!diet || !DIET_LABELS[diet]) {
      return Response.json(
        { error: "Invalid session data." },
        { status: 400 }
      );
    }

    const userMessage = `Goal: ${GOAL_LABELS[goal]}
Diet preference: ${DIET_LABELS[diet]}
${description ? `Additional context: ${description.slice(0, 500)}` : ""}

Provide your response in exactly this format with these four sections. Use plain text only, no markdown formatting:

1. CALORIC GUIDANCE
Provide estimated daily caloric intake range and brief rationale.

2. MACRONUTRIENT BREAKDOWN
Provide recommended protein, carbohydrates, and fats as grams and percentages.

3. DAILY MEAL STRUCTURE
Provide a sample day of meals with bullet points (use - for bullets).

4. PRACTICAL RECOMMENDATIONS
Provide 2-3 actionable, evidence-based recommendations.`;

    const completion = await getClient().chat.completions.create({
      model: getModel(),
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      temperature: 0.4,
      max_tokens: 1000,
    });

    const content = completion.choices[0]?.message?.content || "";
    const sections = parseSections(content);

    return Response.json(sections);
  } catch (err) {
    console.error("Nutrition API error:", err);

    if (err instanceof Error && err.message?.includes("API key")) {
      return Response.json(
        { error: "API configuration error. Please check your API key." },
        { status: 500 }
      );
    }

    return Response.json(
      { error: "Failed to generate nutrition advice. Please try again." },
      { status: 500 }
    );
  }
}

function parseSections(content: string) {
  const sectionPatterns = [
    { key: "calories", pattern: /(?:1\.\s*)?CALORIC GUIDANCE\s*\n([\s\S]*?)(?=(?:2\.\s*)?MACRONUTRIENT|$)/i },
    { key: "macros", pattern: /(?:2\.\s*)?MACRONUTRIENT BREAKDOWN\s*\n([\s\S]*?)(?=(?:3\.\s*)?DAILY MEAL|$)/i },
    { key: "meals", pattern: /(?:3\.\s*)?DAILY MEAL STRUCTURE\s*\n([\s\S]*?)(?=(?:4\.\s*)?PRACTICAL REC|$)/i },
    { key: "recommendations", pattern: /(?:4\.\s*)?PRACTICAL RECOMMENDATIONS?\s*\n([\s\S]*?)$/i },
  ];

  const result: Record<string, string> = {
    calories: "",
    macros: "",
    meals: "",
    recommendations: "",
  };

  for (const { key, pattern } of sectionPatterns) {
    const match = content.match(pattern);
    if (match) {
      result[key] = match[1].trim();
    }
  }

  if (!result.calories && !result.macros && !result.meals && !result.recommendations) {
    result.calories = content.trim();
  }

  return result;
}
