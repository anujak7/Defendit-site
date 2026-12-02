# Defendit implementation review

**Status:** Draft for owner review · **Prepared:** 2026-12-02  
**Company:** Scouteral Private Limited · **Brand:** Defendit · **Country:** India

The website changes are implemented on local branch `codex/defendit-compliance-review`. They have not been pushed or deployed. Public policy pages carry an owner-review notice and must not be treated as final company policy until the outstanding items below are resolved.

## Missing company and product details

- Business email `info@etriqai.com` was confirmed by the owner on 2026-12-02. The earlier alternate spelling `inf0@etriqai.c0m` is not used.
- Exact software functionality, modules, integrations, product requirements, activation/onboarding steps, support channel and support commitments.
- SaaS price, currency, applicable tax treatment, billing cadence, renewal rules, cancellation notice and account termination/data export terms.
- Confirmed professional service catalogue. Earlier site copy mentioned personal/bodyguard, event/bouncer, VIP/executive, transport/escort and corporate/site security requests; the owner must verify which are actually offered.
- Actual locations, availability limits, booking acknowledgement, supplier confirmation and fulfilment procedures.
- For each third-party supplied service: supplier identity, contracting party, Defendit's role, customer/provider responsibilities, provider agreement terms, payment recipient, settlement relationship and liability allocation.
- Approved prices, tax/invoice details and payment due dates for each transaction type.
- Approved cancellation procedure, fees, refund eligibility, refund amounts and processing timelines for SaaS, direct Defendit services and independent-provider bookings.
- Privacy data inventory, purposes and notices, hosting/support/payment vendor names and locations, analytics fields, retention periods, security measures, grievance contact and account deletion process.
- Legal owner approval for governing venue/dispute resolution and all final terms.

## Unapproved policy terms

The following remain deliberately marked `[OWNER APPROVAL REQUIRED]` or `[OWNER MUST PROVIDE]` in the site:

- SaaS billing, renewal, cancellation, refunds, access termination and refund timelines.
- Direct-service cancellation, rescheduling, unavailability handling and refunds.
- Independent-provider booking cancellation, refund recipient, settlement and responsibility terms.
- Privacy retention, user request process, vendor processing and security claims.
- Service locations, categories, licensing, certifications, screening and provider responsibilities.
- Support-response procedures and commitments.
- Any dispute venue beyond the requested reference to applicable Indian law.

The privacy and consumer terms should be reviewed against current Indian law and the company's actual practices. MeitY's official Gazette notifications show phased commencement for the Digital Personal Data Protection Act, 2023 and Digital Personal Data Protection Rules, 2025; counsel should confirm which provisions apply at launch: [DPDP Act commencement notification](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf) and [DPDP Rules, 2025 notification](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf).

## Razorpay readiness checklist — Flow A only

Flow A is limited to Defendit's own SaaS subscriptions and security services directly supplied by Defendit. This codebase currently has no Razorpay checkout, payment SDK, order-creation endpoint, webhook, payment-success state, transaction capture, API credentials or environment-variable configuration.

- [ ] Confirm Scouteral Private Limited's merchant account and written approval for the actual product, business categories and collection flow.
- [ ] Confirm accepted terms, fee/tax/invoice details, currencies, refunds, settlement bank account and account status directly with Razorpay.
- [ ] If international cards are needed, get the separate account/product approval for the exact Flow A use case. Standard card activation or general international-card approval must not be interpreted as approval for third-party collections or settlements. Razorpay's published material describes Route separately for linked-account transfers and excludes Route from its international-collection product list; confirm current merchant-specific eligibility with Razorpay: [Razorpay Route](https://razorpay.com/route/) and [Razorpay international collection information](https://razorpay.com/solutions/e-commerce/).
- [ ] Before implementation, define direct-product order records and separate accounting/reconciliation for SaaS and directly supplied services.
- [ ] Create orders and verify payment status only on a trusted server. Store secrets only in server-side environment configuration or a secret manager; never put a secret in browser code, source control or a public build.
- [ ] Verify checkout signatures server-side; validate webhook signatures; use idempotency and transaction reconciliation; do not fulfil a paid order from a browser redirect alone.
- [ ] Add tested cancellation, duplicate/failed payment and refund operations only after owner-approved policies and payment-provider configuration exist.
- [ ] Keep test mode and live mode separate. Do not show a success result until the trusted server confirms the payment state.

No Razorpay keys or payment integration were added as part of this review.

## Third-party collection and settlement note — Flow B

Flow B covers customer funds for security services supplied by independent agencies/providers and any later settlement to them. It is intentionally not implemented. Do not use a normal merchant checkout as a workaround. Before any implementation, obtain written Razorpay confirmation for the exact permitted product, platform/marketplace role, provider onboarding and due diligence, collection authority, settlement and refund/chargeback model, domestic/international eligibility and all required agreements. Also have counsel approve the contracting-party disclosures, customer terms, provider terms, tax/accounting and operational responsibilities. Maintain a distinct payment flow and records from Flow A. No linked accounts, split settlement, marketplace checkout or payout is enabled in this branch.

## QA scope

- Public routes added: `/platform`, `/saas-solutions`, `/pricing`, `/request-quote`, `/professional-security-services`, `/refund-cancellation`, `/refund-policy`, `/digital-service-delivery` and `/shipping-policy`.
- Existing routes retained and updated: `/`, `/about`, `/services`, `/contact`, `/terms`, `/privacy`, `/how-it-works`, `/trust` and `/login`.
- Quote form opens a prefilled email draft; it does not submit data to a server and does not confirm a booking.
- Footer links include every requested public company and legal page.
- Headless Chrome rendered the required public routes at 390 px and 1280 px viewport widths. No horizontal document overflow appeared; page headings rendered, and the quote form rendered with four required fields. Alias routes returned the SPA shell.
- The quote form opens a `mailto:` draft only; the message is sent only if the visitor sends it from their mail app. A real-browser mail-client send was not performed.
- Responsive layouts use the existing Tailwind breakpoints. Review on real devices and keyboard/screen-reader flows before launch.
- Build and lint results are reported after running the requested commands.
