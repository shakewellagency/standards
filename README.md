# Shakewell standards

> **Made by [Shakewell](https://shakewell.agency).** The public references we design and build from, and how we apply them.

Every Shakewell site and application starts from the same baseline. Where a good public standard exists we adopt it instead of writing our own, say how we use it, and record only where we differ.

**Status: version 0.1, December 2026.** The references are chosen. This first version is in review with the Shakewell team, so expect the Shakewell rules on each page to grow.

## The standards

| Area | We build from | How we use it |
| :--- | :--- | :--- |
| [Web platform](standards/web-platform.md): HTML, CSS, browser JavaScript, performance, accessibility | [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) | Baseline |
| [Interface design](standards/interface-design.md) | [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Checklist |
| [WordPress](standards/wordpress.md) | [WordPress Coding Standards](https://github.com/WordPress/WordPress-Coding-Standards) | Enforced |
| | [10up Engineering Best Practices](https://github.com/10up/Engineering-Best-Practices) | Reference |
| [Laravel](standards/laravel.md) | [Laravel best practices](https://github.com/alexeymezenin/laravel-best-practices) | Reference |
| [React and Next.js](standards/react-nextjs.md) | [Bulletproof React](https://github.com/alan2207/bulletproof-react) | Reference |
| [Security](standards/security.md) | [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS) | Checklist |
| [Launch](standards/launch.md) | [Front-End Checklist](https://github.com/thedaviddias/Front-End-Checklist) | Checklist |

How we use a reference:

- **Baseline.** Installed in every project. Developers and coding agents follow it by default.
- **Enforced.** Checked by tooling in CI. A failure blocks the merge.
- **Checklist.** Worked through at a set point, such as design handover, security review or launch. Anything not met is written down.
- **Reference.** The default answer when a question comes up. Not checked automatically.

Not covered yet: mobile apps, infrastructure and deployment, and content and SEO beyond the launch checklist.

## Start a project

1. Install the baseline in the project root, with telemetry off. It needs Node.js 22 or later.

   ```sh
   npx modern-web-guidance@latest install --telemetry=false
   ```

2. Commit a `.mwgrc` file in the project root so telemetry stays off for everyone on the project:

   ```json
   { "telemetry": false }
   ```

3. Copy [`templates/AGENTS.md`](templates/AGENTS.md) into the project root and delete the sections for stacks the project doesn't use.
4. Open the page for each stack in the table above and do what it lists under "On every project".
5. Where the project can't follow a standard, say so in the project's README, with the reason.

## Keeping it current

[`upstream.json`](upstream.json) lists every reference, the release we last reviewed and when. [`MAINTAINING.md`](MAINTAINING.md) says how the references are reviewed, how a standard changes and how versions are numbered. Every change is in the [changelog](CHANGELOG.md).

## Changing a standard

Open a pull request. Say what changes for a developer on a project, and add a changelog line. This repository is public: no client, staff or host names anywhere in it.

## Licence

The pages are under [CC BY 4.0](LICENSE-CC-BY-4.0): reuse them with credit to Shakewell. The code in `scripts/` and the files in `templates/` are under the [MIT licence](LICENSE-MIT). The references we link to keep their own licences.

## Made by Shakewell

These are the standards behind the sites, applications and [free WordPress plugins](https://github.com/orgs/shakewellagency/repositories?q=shakewell-) that [Shakewell](https://shakewell.agency) builds. Use them, fork them and send fixes.
