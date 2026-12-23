# Web platform

**We build from:** [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance), stewarded by the Google Chrome, Microsoft Edge, Mozilla Firefox and MDN teams. Reviewed at v1.0.5.

**How we use it:** Baseline. It applies to every project that ships HTML, CSS or JavaScript to a browser, whatever the back end is.

## What it covers

Hundreds of guides, each a plain markdown file, on accessibility, CSS, forms, HTML, JavaScript, performance, privacy, security, UI components and behaviours, and visual design. A guide says which modern platform feature to use, how well browsers support it, and what fallback to ship.

It is built for coding agents: the agent searches the guides and pulls the right one into its context before it writes code. Developers can read the same guides in the [guides folder](https://github.com/GoogleChrome/modern-web-guidance/tree/main/skills/modern-web-guidance/guides) or in the [documentation](https://developer.chrome.com/docs/modern-web-guidance).

## On every project

1. Install it in the project root, with telemetry off. It needs Node.js 22 or later.

   ```sh
   npx modern-web-guidance@latest install --telemetry=false
   ```

2. Commit a `.mwgrc` file in the project root:

   ```json
   { "telemetry": false }
   ```

3. Update it at the start of each phase of work:

   ```sh
   npx modern-web-guidance@latest update
   ```

4. On an existing codebase, find the old patterns worth replacing:

   ```sh
   npx modern-web-guidance@latest legacy-scan .
   ```

   Treat the result as suggestions to review, not a list to work through.

## Shakewell rules

- **Telemetry off.** Unless told otherwise, the tool sends anonymous usage data to Google, including the search queries an agent writes. Those queries can describe what a client is building, so we turn it off on every project.
- **No experimental features without agreement.** Guides for Origin Trial and volatile features are locked by default. Leave `allowOriginTrials` and `allowVolatileFeatures` unset unless the project lead agrees, and record it in the project's README.
- **Working without an agent, read the guide first.** Search for what you are building, then read the guide it names:

  ```sh
  npx modern-web-guidance@latest search "animate a dialog modal backdrop"
  npx modern-web-guidance@latest retrieve "animate-to-from-top-layer"
  ```

- **The project's browser support wins.** If a project has to support a browser that a guide's fallback doesn't cover, ship the fallback the project needs and note it in the project's README.

## Licence

The tool's code is Apache-2.0 and the guides are CC BY 4.0. We link to the guides and don't copy them here.
