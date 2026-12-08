# ADR 012 — Hospitality-first review branch

**Status:** Approved for production by the owner.
**Date:** 2026-12-07

## Decision

Position All-Purpose Apps LLC as a founder-led digital studio for NYC hospitality. Retain the broader company name, approved particle-A artwork, brand fonts and the prominent tagline **Your ideas. Made from scratch.** Use light cream, forest green and restrained terracotta with an abstract order-ticket motif rather than literal flour or kitchen imagery.

The landing page leads with hospitality, three suggested starting offers, relevant independent product examples, an anonymized event workspace with invented records, the founder story, and a link to the existing contact page. Pricing is non-binding; approval and scope are required before any quote. Do not publicly identify the hospitality client or use its assets without permission. Preserve maturity labels and do not invent customer outcomes.

## Isolation

Local branch: `review/hospitality-redesign`; base production commit `e6bb07d308d58ac02034af32806b0de7c33522a2`. No push, merge, deployment, hosting change, paid service, or live contact test is part of this review. The existing repository is public, so use the local worktree rather than pushing draft copy. Existing contact page, API, and provider configuration are untouched.

## Local review

Run `npm ci`, `npm run build`, then `npm run start -- --hostname 127.0.0.1 --port 4317`. Review at http://127.0.0.1:4317 on this Mac. No production secrets are needed. The local contact page displays its existing email fallback when providers are not configured.

Review 320, 390, 768, 1280 and 1440 pixel viewports. Verify logo/font loading, tagline visibility, scroll width, section links, contact navigation, lint, typecheck, isolated tests and build. Captures from the running application are stored in the ignored `outputs/hospitality-review/` directory.

## Launch gate

Owner signs off on mobile and desktop design, wording and starting prices. Separately confirm client publication permission if naming it; otherwise leave the example anonymized. Review on a protected Vercel preview only if authorized, then merge and verify production only after explicit launch approval. No domain changes required; validate inquiry delivery using a labeled synthetic test with owner authorization.
