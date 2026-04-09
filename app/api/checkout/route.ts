import { NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { goal, diet, description } = body;

    if (!goal || !diet) {
      return Response.json(
        { error: "Please fill in your goal and diet preference." },
        { status: 400 }
      );
    }

    const origin = request.headers.get("origin") || "http://localhost:3000";

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Leafbit Nutrition Advice",
              description:
                "Personalized, AI-powered nutrition plan with caloric guidance, macros, meal structure, and recommendations.",
            },
            unit_amount: 2500, // $25.00
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/app/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/app`,
      metadata: {
        goal,
        diet,
        description: (description || "").slice(0, 500),
      },
    });

    return Response.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("Checkout error:", message);
    return Response.json(
      { error: `Checkout failed: ${message}` },
      { status: 500 }
    );
  }
}
