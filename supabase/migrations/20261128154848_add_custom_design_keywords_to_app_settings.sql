/*
# Add custom design keyword list to app settings

1. Plain-English summary
- This adds a place to store the list of words (for example "Customised", "Personalised")
  that the app uses to recognise which orders are custom orders.
- Storing the list in the shared settings row means every team member and every device
  uses the same keyword list, editable from the app's Settings screen.

2. Modified tables
- `app_settings`: adds one new nullable column
  - `custom_design_keywords` (text): comma-separated list of trigger words matched
    against order item titles. Empty/null means the app falls back to its built-in
    default list.

3. Security
- No policy changes: the table already has row level security and grants for the
  roles the app uses. The new column is covered by the existing table-level grants.

4. Notes
- The change is additive and idempotent (ADD COLUMN IF NOT EXISTS). No existing
  data is touched.
*/

ALTER TABLE app_settings
  ADD COLUMN IF NOT EXISTS custom_design_keywords text;
