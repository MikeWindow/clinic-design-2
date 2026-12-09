/*
# Create appointment_requests table (single-tenant, no auth)

1. New Tables
- `appointment_requests`
- `id` (uuid, primary key, default gen_random_uuid())
- `full_name` (text, not null) - patient's full name
- `phone` (text, not null) - contact phone number
- `appointment_date` (date, not null) - preferred consultation date (never a Sunday, validated server-side)
- `preferred_time` (text, not null) - 'morning' (10 AM - 2 PM) or 'evening' (5 PM - 8 PM)
- `enquiry` (text, nullable) - optional consultation enquiry message
- `status` (text, not null, default 'pending') - request status: pending | confirmed | cancelled
- `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `appointment_requests`.
- Grant INSERT to `anon` and `authenticated` only (patients submit requests without signing in).
- INSERT policy: public visitors may submit appointment requests with valid values.
- No SELECT/UPDATE/DELETE policies: submitted requests are private; the clinic reviews them via the service role / dashboard only.
3. Validation notes
- A CHECK constraint rejects Sunday dates, empty names, missing phone, and invalid time slots at the database level.
*/

CREATE TABLE IF NOT EXISTS appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  appointment_date date NOT NULL,
  preferred_time text NOT NULL CHECK (preferred_time IN ('morning', 'evening')),
  enquiry text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT appointment_requests_name_length CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  CONSTRAINT appointment_requests_phone_format CHECK (phone ~ '^[0-9+\-\s()]{7,20}$'),
  CONSTRAINT appointment_requests_not_sunday CHECK (EXTRACT(DOW FROM appointment_date) <> 0),
  CONSTRAINT appointment_requests_status CHECK (status IN ('pending', 'confirmed', 'cancelled'))
);

ALTER TABLE appointment_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON appointment_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit appointment requests" ON appointment_requests;
CREATE POLICY "Public can submit appointment requests"
ON appointment_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(trim(full_name)) BETWEEN 2 AND 120
  AND phone ~ '^[0-9+\-\s()]{7,20}$'
  AND EXTRACT(DOW FROM appointment_date) <> 0
  AND preferred_time IN ('morning', 'evening')
);
