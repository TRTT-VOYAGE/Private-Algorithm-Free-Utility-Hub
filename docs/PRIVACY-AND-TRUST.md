# Privacy, Trust & User Data

## Default behavior
- Keep calculations in the browser whenever possible.
- Do not require an account for simple local utilities.
- Do not transmit calculator inputs to a server unless a clearly described feature requires it.
- Do not add analytics, advertising pixels, session replay or tracking by default.
- If analytics are introduced, document the provider, events, consent basis, retention and opt-out.

## Accounts and saved work
If cloud sync or saved workspaces are introduced, explain what is stored, why, where, for how long, who can access it, and how a user can export or delete it. Use least-privilege access controls and server-side authorization.

## Payments
Use a qualified payment provider. Do not store raw card data. Keep payment secrets server-side. Verify webhook signatures, deduplicate events and reconcile provider settlements. Publish clear price, renewal, cancellation and refund terms before charging.

## Security
- Never commit API keys, bot tokens, database credentials or private customer data.
- Validate and encode user-controlled content.
- Keep dependencies minimal and reviewed.
- Test authorization and data isolation before multi-user features.
- Provide a contact path for security reports.

## Bangladesh launch
Before collecting personal data or accepting payments, review applicable Bangladesh laws and provider terms with qualified local advice. This document is engineering guidance, not legal or tax advice.
