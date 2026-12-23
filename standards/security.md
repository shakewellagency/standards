# Security

**We build from:** the [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS) (ASVS). Reviewed at [5.0.0](https://github.com/OWASP/ASVS/tree/v5.0.0), the latest stable version.

**How we use it:** Checklist, for security review.

## What it covers

Requirements an application can be verified against, grouped into chapters such as encoding and sanitisation, validation and business logic, web front-end security, APIs, file handling, authentication, session management, authorisation, cryptography, configuration, data protection and logging. It defines three verification levels, each deeper than the last.

## On every project

1. **Agree the level at the start.** Decide with the client which ASVS level the project is verified against and record it in the project's README. ASVS suggests starting with Level 1.
2. **Review against it before launch,** and again after any change to sign-in, sessions, payments, file upload or how personal data is handled. Use the chapters that apply and skip the ones that don't.
3. **Write down the gaps.** Anything not met at the agreed level is fixed or recorded, with the reason.
4. **Use the stable version.** The repository also publishes a "latest" build from its main branch, which its maintainers mark as a preview. Don't verify against that.

## Shakewell rules

- **Browser-side security follows the baseline.** [Modern Web Guidance](web-platform.md) has guides for Content Security Policy, sanitising untrusted HTML and passkeys.
- **WordPress has its own basics.** See [WordPress](wordpress.md).
- **Audit dependencies in CI,** as the plugin template does with `composer audit`.
- **No secrets in a repository,** public or private.

## Reporting a problem in Shakewell's public code

Report it privately. Email security@shakewell.agency, or use "Report a vulnerability" on the repository's Security tab. Don't open a public issue or pull request.
