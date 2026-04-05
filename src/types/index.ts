// TypeScript types for SnapCut AI

export type SubscriptionType = "free" | "pro" | "business";

export interface UserProfile {
  id: string;
  subscription_type: SubscriptionType;
  credits_remaining: number;
  created_at: string;
}

export interface ImageRecord {
  id: string;
  user_id: string;
  original_image_url: string;
  processed_url: string;
  created_at: string;
}

export interface PaymentRecord {
  id: string;
  user_id: string;
  amount: number;
  payment_method: "easypaisa" | "jazzcash" | "stripe";
  status: "pending" | "completed" | "failed";
  created_at: string;
}

export interface Plan {
  name: string;
  price: number;
  annualPrice: number;
  credits: number | "unlimited";
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface RemoveBgResponse {
  success: boolean;
  processed_url: string;
  credits_remaining: number;
  error?: string;
}

export interface PaymentInitResponse {
  success: boolean;
  payment_url?: string;
  session_url?: string;
  error?: string;
}
