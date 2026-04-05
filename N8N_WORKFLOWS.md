# SnapCut AI — n8n Workflow Structure

This document explains how to set up the n8n workflows that power SnapCut AI's backend.

---

## Overview

n8n acts as the entire backend. The frontend never touches any API secrets. All sensitive operations happen inside n8n workflows.

```
Frontend → n8n Webhook → [Supabase check → Clipdrop → Cloudinary → Supabase update] → JSON response
```

---

## Workflow 1: Remove Background (`/webhook/remove-background`)

### Nodes (in order):

1. **Webhook Trigger** (POST)
   - Method: POST
   - Authentication: None (validate Bearer token manually below)
   - Receives: `multipart/form-data` with `image` file and `user_id`

2. **HTTP Request — Supabase: Get User** 
   - URL: `https://YOUR_PROJECT.supabase.co/rest/v1/profiles?id=eq.{{$json.user_id}}&select=*`
   - Headers: `apikey: YOUR_SERVICE_KEY`, `Authorization: Bearer YOUR_SERVICE_KEY`
   - Method: GET

3. **IF Node — Check Credits**
   - Condition: `{{$json[0].credits_remaining}} > 0`
   - True → Continue
   - False → Return error `{"success": false, "error": "No credits remaining"}`

4. **HTTP Request — Clipdrop: Remove Background**
   - URL: `https://clipdrop-api.co/remove-background/v1`
   - Method: POST
   - Headers: `x-api-key: YOUR_CLIPDROP_KEY`
   - Body: Form Data with `image_file` binary from webhook body

5. **HTTP Request — Cloudinary: Upload**
   - URL: `https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload`
   - Method: POST
   - Body:
     ```
     file: data:image/png;base64,{{$binary.data.toString('base64')}}
     upload_preset: snapcut-processed
     folder: snapcut/{{user_id}}
     ```

6. **HTTP Request — Supabase: Insert Image Record**
   - URL: `https://YOUR_PROJECT.supabase.co/rest/v1/images`
   - Method: POST
   - Body:
     ```json
     {
       "user_id": "{{user_id}}",
       "processed_image_url": "{{$json.secure_url}}"
     }
     ```

7. **HTTP Request — Supabase: Deduct Credit**
   - URL: `https://YOUR_PROJECT.supabase.co/rest/v1/rpc/deduct_credit`
   - Method: POST
   - Body: `{"p_user_id": "{{user_id}}"}`
   
   *(Create this RPC in Supabase: decrements credits_remaining by 1)*

8. **Respond to Webhook**
   - Response:
     ```json
     {
       "success": true,
       "processed_image_url": "{{cloudinary_url}}",
       "credits_remaining": {{new_credits}}
     }
     ```

---

## Workflow 2: Initiate Payment (`/webhook/payment-init`)

### Purpose: Generate Easypaisa / JazzCash redirect URL

1. **Webhook Trigger** (POST)
   - Receives: `user_id`, `plan`, `amount`, `payment_method`, `return_url`, `cancel_url`

2. **IF Node — Select Gateway**
   - Easypaisa branch → Build EasyPay URL with merchant credentials
   - JazzCash branch → Build JazzCash URL with merchant credentials

3. **HTTP Request — Supabase: Insert Pending Payment**
   - Insert into `payments` table with status `pending`

4. **Respond to Webhook**
   ```json
   {
     "success": true,
     "payment_url": "https://easypaisa.com.pk/checkout?..."
   }
   ```

---

## Workflow 3: Stripe Session (`/webhook/stripe-session`)

1. **Webhook Trigger** (POST)
   - Receives: `user_id`, `plan`, `amount`, `success_url`, `cancel_url`

2. **HTTP Request — Stripe: Create Checkout Session**
   - URL: `https://api.stripe.com/v1/checkout/sessions`
   - Auth: Bearer `YOUR_STRIPE_SECRET_KEY`
   - Body (form-encoded):
     ```
     payment_method_types[0]=card
     mode=payment
     line_items[0][price_data][currency]=pkr
     line_items[0][price_data][unit_amount]={{amount * 100}}
     line_items[0][price_data][product_data][name]={{plan}} Plan
     line_items[0][quantity]=1
     success_url={{success_url}}?session_id={CHECKOUT_SESSION_ID}
     cancel_url={{cancel_url}}
     metadata[user_id]={{user_id}}
     metadata[plan]={{plan}}
     ```

3. **HTTP Request — Supabase: Insert Pending Payment**

4. **Respond to Webhook**
   ```json
   {
     "success": true,
     "session_url": "https://checkout.stripe.com/..."
   }
   ```

---

## Workflow 4: Payment Confirmation Webhook (`/webhook/payment-confirm`)

*This webhook is called by Stripe / Easypaisa / JazzCash after payment.*

1. **Webhook Trigger** — receives payment gateway callback
2. **Verify payment signature** (Stripe: `stripe-signature` header)
3. **Extract** `user_id` and `plan` from metadata
4. **HTTP Request — Supabase: Update Payment Status** → `completed`
5. **HTTP Request — Supabase: Update User Credits & Subscription**
   - Pro: set `subscription_type = 'pro'`, `credits_remaining = 100`
   - Business: set `subscription_type = 'business'`, `credits_remaining = 9999`
6. **Respond** `{ "received": true }`

---

## Environment Variables Needed in n8n

| Variable | Value |
|---|---|
| `SUPABASE_URL` | `https://xxx.supabase.co` |
| `SUPABASE_SERVICE_KEY` | Your Supabase service role key |
| `CLIPDROP_API_KEY` | Your Clipdrop API key |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |
| `STRIPE_SECRET_KEY` | `sk_live_...` |
| `EASYPAISA_MERCHANT_ID` | From Easypaisa merchant portal |
| `EASYPAISA_HASH_KEY` | From Easypaisa merchant portal |
| `JAZZCASH_MERCHANT_ID` | From JazzCash merchant portal |
| `JAZZCASH_PASSWORD` | From JazzCash merchant portal |
| `JAZZCASH_INTEGRITY_SALT` | From JazzCash merchant portal |

---

## Supabase RPC Function for Credit Deduction

Run this in Supabase SQL Editor:

```sql
CREATE OR REPLACE FUNCTION deduct_credit(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
  new_credits INTEGER;
BEGIN
  UPDATE public.profiles
  SET credits_remaining = GREATEST(0, credits_remaining - 1)
  WHERE id = p_user_id
  RETURNING credits_remaining INTO new_credits;
  RETURN new_credits;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```
