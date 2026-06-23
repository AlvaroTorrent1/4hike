import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { productSlug, priceId } = body as {
    productSlug?: string;
    priceId?: string;
  };

  const stripeSecret = process.env.STRIPE_SECRET_KEY;

  if (!stripeSecret) {
    return NextResponse.json({
      message:
        "Stripe no configurado. Añade STRIPE_SECRET_KEY y STRIPE_PRICE_ID en .env.local",
      productSlug,
      priceId,
    });
  }

  try {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(stripeSecret);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/es/productos/${productSlug}?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/es/productos/${productSlug}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error creando sesión de checkout" },
      { status: 500 },
    );
  }
}
