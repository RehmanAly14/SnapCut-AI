import { RemoveBgResponse, PaymentInitResponse } from "@/types";

const N8N_REMOVE_BG = process.env.NEXT_PUBLIC_N8N_REMOVE_BG_WEBHOOK!;
const N8N_PAYMENT_INIT = process.env.NEXT_PUBLIC_N8N_PAYMENT_INIT_WEBHOOK!;
const N8N_STRIPE_SESSION = process.env.NEXT_PUBLIC_N8N_STRIPE_SESSION_WEBHOOK!;

/**
 * Send image FormData to n8n webhook for background removal.
 * n8n handles: Supabase credit check → Clipdrop → Cloudinary upload → credit deduction.
 */
export async function removeBackground(
  file: File,
  userId: string,
  accessToken: string
): Promise<RemoveBgResponse> {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("user_id", userId);

  const response = await fetch("/api/remove-background", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  if (!response.ok) {
  const error = await response.json().catch(() => ({}));
  throw new Error(
    error.message || `Background removal failed (${response.status})`
  );
}

  return response.json();
}

/**
 * Initiate a payment via Easypaisa or JazzCash.
 * n8n generates the gateway redirect URL with merchant credentials.
 */
export async function initiatePayment(payload: {
  userId: string;
  planName: string;
  amount: number;
  paymentMethod: "easypaisa" | "jazzcash";
  accessToken: string;
}): Promise<PaymentInitResponse> {
  const response = await fetch(N8N_PAYMENT_INIT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${payload.accessToken}`,
    },
    body: JSON.stringify({
      user_id: payload.userId,
      plan: payload.planName,
      amount: payload.amount,
      payment_method: payload.paymentMethod,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Payment initiation failed");
  }

  return response.json();
}

/**
 * Create a Stripe Checkout session via n8n.
 * n8n uses server-side Stripe secret key to create the session.
 */
export async function createStripeSession(payload: {
  userId: string;
  planName: string;
  amount: number;
  accessToken: string;
}): Promise<PaymentInitResponse> {
  const response = await fetch(N8N_STRIPE_SESSION, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${payload.accessToken}`,
    },
    body: JSON.stringify({
      user_id: payload.userId,
      plan: payload.planName,
      amount: payload.amount,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Stripe session creation failed");
  }

  return response.json();
}
