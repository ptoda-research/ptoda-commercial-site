# PTODA Personal Exposure Intelligence

Discovery scaffold for `exposure.ptoda.com`.

This is deliberately isolated from the live CRM, Revenue Integrity Scanner and Cyber Scan. The current build is a static, customer-led guided self-check. It does not connect to accounts, devices, networks, breach providers or dark-web sources, and it collects no customer data.

## Local verification

```sh
npm test
```

## Cloudflare boundary

`wrangler.toml` defines a separate Worker named `ptoda-personal-exposure` with static assets in `public/`. The `/health` endpoint is intentionally read-only. `/api/*` remains disabled until the consent model, data minimisation, report security and supplier contracts are approved.

The intended custom domain is `exposure.ptoda.com`. No DNS record, Worker deployment or production secret is included in this scaffold.

### Controlled preview deployment

From a machine with Cloudflare access and Wrangler installed:

```sh
wrangler login
wrangler deploy --name ptoda-personal-exposure-preview
```

The deploy command must be run from this directory and should be inspected at its generated `workers.dev` URL before any custom-domain binding. Do not bind `exposure.ptoda.com` until the preview is accepted.

## Next controlled stages

1. Review the product language and safety boundaries.
2. Add a consent and subject-verification flow without collecting unnecessary identity documents.
3. Define evidence, confidence, retention, report access and deletion rules.
4. Add replaceable provider adapters for authorised breach and public-source checks.
5. Connect the CRM only through an explicit, scoped integration contract.
6. Deploy to a non-production preview, then bind `exposure.ptoda.com` after acceptance.
