/*
# Create inquiries table (single-tenant, no auth)

1. New Tables
- `inquiries`
  - `id` (uuid, primary key)
  - `name` (text, not null) - name of the person inquiring
  - `email` (text, not null) - contact email
  - `phone` (text) - optional phone number
  - `organization` (text) - optional organization/company name
  - `event_type` (text) - optional type of event (conference, trade show, etc.)
  - `attendees` (text) - optional estimated number of attendees
  - `event_date` (text) - optional date of the event
  - `message` (text, not null) - the inquiry message
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `inquiries`.
- Allow anon + authenticated INSERT only (public can submit inquiries).
- No SELECT/UPDATE/DELETE for anon to protect submitted data.
*/

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  organization text,
  event_type text,
  attendees text,
  event_date text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_inquiries" ON inquiries;
CREATE POLICY "anon_insert_inquiries" ON inquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);
