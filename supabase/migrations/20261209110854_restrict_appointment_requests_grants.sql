/*
# Restrict appointment_requests grants to INSERT only

1. Modified Tables
- `appointment_requests`: revoke SELECT, UPDATE, DELETE from `anon` and `authenticated`.
2. Security
- The public website only submits new requests. Existing rows stay private to the clinic (service role / dashboard).
*/

REVOKE SELECT, UPDATE, DELETE ON appointment_requests FROM anon, authenticated;
