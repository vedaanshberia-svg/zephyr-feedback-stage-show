# Zephyr department feedback

Standalone public feedback site for the Stage Show department at Zephyr 2026–2027.

## Visitor flow

1. Every new page visit starts by asking for first name, last name, and email.
2. The visitor answers five required emoji rating questions.
3. Additional comments are optional.
4. A successful submission is stored by the central feedback API. The central database records a unique submission ID and submission timestamp.
5. Repeat submissions are blocked per department by email or by matching first and last name.

The five emoji choices follow the existing Feedback Dispatch palette: 😞 Needs Work, 😐 Fair, 🙂 Good, 😄 Great, and 🤩 Amazing.

## Deployment

This repository contains the public department website only. Feedback records are not stored in GitHub Pages or in the visitor's browser. The API and protected admin dashboard are in the zephyr-feedback-admin repository.

1. Deploy the central API/admin project using its Render Blueprint.
2. In src/config.ts, replace the placeholder API_BASE_URL with the HTTPS URL assigned to the central Render service, or set VITE_API_BASE_URL during the build.
3. In GitHub, open Settings → Pages and select GitHub Actions as the build and deployment source.
4. Push to main. The workflow in .github/workflows/pages.yml builds and publishes the site.

The seven department sites share the same GitHub Pages origin under this account, which is already included in the central API's default allowed-origin list. Add any custom domain to ALLOWED_ORIGINS on the central service.

## Local development

Run npm install, set VITE_API_BASE_URL to the central API URL when running locally, then run npm run dev.

## Privacy and duplicate protection

The visitor form has no sign-in requirement. It asks for identity details again on every fresh page load. It never stores the identity in local storage. The central API normalises email and full name and uses database-level unique indexes scoped to this department. The indexes provide concurrency-safe duplicate prevention.

Do not put database files, passwords, or private credentials in this repository.