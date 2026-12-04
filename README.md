<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/d7dabc0a-83ff-4a70-9f1a-ec4625221567

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Local product jobs integration

Careers reads the product's GET /api/v1/public/jobs feed through the Vite proxy. Set SPC_API_TARGET to the product backend (default http://127.0.0.1:8081). The product must explicitly enable SPC_CAREERS_ENABLED=true. Open /#careers to enter the existing website's Careers section directly. Public listings refresh every three seconds while visible and on focus. Unpublished/inactive jobs disappear. An application already being reviewed stays open, but cannot be submitted while the job is unavailable. Only public job fields are consumed; no staff login, credentials or internal records are forwarded.

For this paired local setup, the parent start-local.sh starts the product on 3002 and website on 3004. The product owns PostgreSQL; its website-review sibling does not need the standalone form backend for job browsing. Existing inquiry/newsletter/assessment forms are unchanged and still have their prior simulated-submission limitation. Job applications use resume upload, parsed-detail review/edit, consent and final submission. Parsing alone creates no candidate record. Vite proxy settings apply only to local development.

Validate with npm run lint and npm run build. No external model/API key is needed for browsing jobs.

## Vercel production connection

vercel.json forwards /api/v1/public/jobs and its nested application endpoints to https://recruitment.spc.co.in. Deploy the matching product backend before expecting listings or submissions to work. Enable SPC_CAREERS_ENABLED and allow the actual website origins through SPC_CAREERS_ORIGINS (the Vercel hostname and, after domain setup, https://spc.co.in and any served www hostname). The website never receives staff credentials. Connecting spc.co.in to Vercel is a separate DNS/domain operation.

Application submission has not been verified against production. Existing unrelated website forms remain unchanged.
