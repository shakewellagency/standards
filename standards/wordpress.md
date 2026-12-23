# WordPress

**We build from:**

- [WordPress Coding Standards](https://github.com/WordPress/WordPress-Coding-Standards) (WPCS). Reviewed at 3.4.1.
- [10up Engineering Best Practices](https://github.com/10up/Engineering-Best-Practices) ([read it here](https://10up.github.io/Engineering-Best-Practices/)).
- [shakewell-plugin-template](https://github.com/shakewellagency/shakewell-plugin-template), the starting point for every Shakewell plugin.

**How we use them:** WPCS is Enforced. The 10up handbook is the Reference for everything WPCS doesn't check, such as theme structure, performance and caching.

## On every project

1. **Lint PHP with WPCS.** Use PHP_CodeSniffer with the `WordPress` ruleset and `PHPCompatibilityWP`. Copy `phpcs.xml.dist` from the plugin template and change the text domain and prefixes.
2. **Use WPCS 3.4.1 or later.** 3.4.1 is a security release. Before it, linting untrusted PHP with the `WordPress` or `WordPress-Extra` ruleset, for example in a CI job that lints pull requests, could run commands on the machine doing the linting. See the [advisory](https://github.com/WordPress/WordPress-Coding-Standards/security/advisories/GHSA-3pwp-g2mj-5p3v).
3. **Run it in CI on every pull request.** A failure blocks the merge. The template's CI workflow does this, and audits dependencies with `composer audit`.
4. **Start a new plugin from the template.** Use "Use this template" on GitHub and follow "Rules every plugin follows" in its README.
5. **Headless sites.** The WordPress side follows this page. The front end follows [Web platform](web-platform.md) and [React and Next.js](react-nextjs.md).

## Shakewell rules

The plugin rules live in the [template's README](https://github.com/shakewellagency/shakewell-plugin-template#rules-every-plugin-follows), so there is one copy of them. These apply to all WordPress work, plugin or not:

- **Security basics on every action.** Capability check, nonce check, sanitise input, escape output late at the point of output, prepared SQL, and no secrets in options or logs.
- **Prefix everything global.** Functions, classes, constants, options, transients, hooks, and script and style handles.
- **Enqueue, don't inline.** Scripts and styles go through `wp_enqueue_*`. Use the libraries WordPress bundles instead of shipping copies.
- **No client content in public code.** No client, staff or host names, ids or account numbers in a public repository.
