// pages/api/checkout/index.ts
import type { NextApiRequest, NextApiResponse } from "next"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const { items } = req.body

    const line_items = items.map((item: { name: string; price: number; quantity: number }) => ({
      price_data: {
        currency: "ron",
        product_data: {
          name: item.name
        },
        unit_amount: Math.round(item.price * 100)
      },
      quantity: item.quantity ?? 1
    }))

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",

      // Colecteaza email-ul clientului
      customer_creation: "always",

      // Colecteaza adresa de livrare
      shipping_address_collection: {
        allowed_countries: ["RO", "DE", "FR", "IT", "ES", "GB", "US", "NL", "BE", "AT"],
      },

      // Colecteaza numarul de telefon
      phone_number_collection: {
        enabled: true,
      },

      // Optiuni de livrare
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: 0, currency: "ron" },
            display_name: "Livrare standard",
            delivery_estimate: {
              minimum: { unit: "business_day", value: 3 },
              maximum: { unit: "business_day", value: 5 },
            },
          },
        },
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: 2500, currency: "ron" },
            display_name: "Livrare expres",
            delivery_estimate: {
              minimum: { unit: "business_day", value: 1 },
              maximum: { unit: "business_day", value: 2 },
            },
          },
        },
      ],

      success_url: `${process.env.NEXT_PUBLIC_URL}/order-success`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/cart`,
    })

    return res.status(200).json({ url: session.url })
  } catch (error: any) {
    console.error("Stripe error:", error?.message || error)
    return res.status(500).json({ error: error?.message || "Stripe session failed" })
  }
}