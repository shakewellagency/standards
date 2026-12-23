# Maintaining these standards

How this repository is kept current.

## Owner

One person at Shakewell owns this repository and approves every change. Once a `CODEOWNERS` file names them, GitHub asks them to review every pull request. Until then the repository admins approve changes.

## Reviewing the references

[`upstream.json`](upstream.json) is the list of everything we build from. For each reference it records the repository, the page here that uses it, how we use it, the release we last reviewed and the date.

[`scripts/check-upstream.mjs`](scripts/check-upstream.mjs) compares that list with GitHub and reports any reference that:

- has a new release at or above its `notify` size: `patch`, `minor` or `major` (`minor` when not set)
- has been archived, moved or deleted
- has had no commits for `dormantAfterDays` (540 days)
- was last reviewed more than `reviewEveryDays` ago (180 days)

Run it with Node.js 20 or later. It needs no install.

```sh
node scripts/check-upstream.mjs
```

The [Upstream check](.github/workflows/upstream-check.yml) workflow runs it at the start of each month. When a reference needs a look it opens one issue, "Upstream standards review", or updates that issue if it is already open. You can also start it by hand from the Actions tab. GitHub pauses scheduled workflows in a public repository after 60 days without activity, so if this repository has been quiet, check the Actions tab and switch it back on.

To review a reference:

1. Read its release notes, or its commits, since the release we recorded.
2. Decide whether any page here has to change, and change it.
3. Set `release` and `reviewed` for that reference in `upstream.json`.
4. Add a changelog line and open a pull request.

Review every reference at least every six months, and straight away when one ships a security release.

## Changing a standard

1. Open a pull request. Say what changes for a developer on a project.
2. The owner reviews it. A change that makes existing projects do something needs the leads of the affected stack to agree first.
3. Add a changelog line, merge, and tag the release.

## Adding, replacing or dropping a reference

A reference has to be public, under an open licence, actively maintained, and about something we actually build. Prefer one maintained by an organisation or a standards body over one person's repository. When a reference is archived or goes quiet, replace it: a dead link is not a standard.

Add the reference to `upstream.json` in the same pull request as the page that uses it.

## Versions

- **Patch** (0.1.x): wording, links, or the reviewed release of a reference.
- **Minor** (0.x.0): a new rule, page or reference.
- **Major** (x.0.0): a reference replaced or dropped, or anything else that makes existing projects change.

Tag each release `vX.Y.Z`. Version 1.0.0 is the first one the whole team has reviewed.

## Rules for this repository

- **No client content anywhere.** This repository is public. No client, staff or host names, ids or account numbers in pages, examples, commit messages or issues. Use neutral examples.
- **Link, don't copy.** Each reference has its own licence. We say how we use it and link to it.
- **Say what to do.** A rule is something a developer can act on or a reviewer can check.
- **Keep Shakewell rules short.** If the reference already says it, don't repeat it.
