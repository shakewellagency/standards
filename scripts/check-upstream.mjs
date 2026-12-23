#!/usr/bin/env node
// Compares upstream.json with GitHub and prints, as markdown, every reference
// that needs a look: a new release, a repository that was archived, moved or
// deleted, one that has gone quiet, or one we haven't reviewed for a while.
//
//   node scripts/check-upstream.mjs
//
// Needs Node.js 20 or later and nothing else. Set GITHUB_TOKEN to avoid the
// anonymous rate limit. See MAINTAINING.md.

import { access, appendFile, readFile } from 'node:fs/promises';

const api = process.env.GITHUB_API_URL || 'https://api.github.com';
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const today = process.env.CHECK_DATE ? new Date(process.env.CHECK_DATE) : new Date();
const root = new URL('../', import.meta.url);
const config = JSON.parse(await readFile(new URL('upstream.json', root), 'utf8'));

const DAY = 86_400_000;
const daysSince = (date) => Math.floor((today - new Date(date)) / DAY);
const day = (date) => new Date(date).toISOString().slice(0, 10);

async function get(path) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'shakewell-standards-upstream-check',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(api + path, { headers });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`);
  return response.json();
}

// "v1.0.5" -> [1, 0, 5], "v5.0.0_release" -> [5, 0, 0], "latest" -> null
function version(tag) {
  const match = /(\d+)\.(\d+)(?:\.(\d+))?/.exec(tag ?? '');
  return match ? [Number(match[1]), Number(match[2]), Number(match[3] ?? 0)] : null;
}

function compare(a, b) {
  for (let i = 0; i < 3; i += 1) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

// How big the step between two tags is. "other" when either isn't a version number.
function step(from, to) {
  const a = version(from);
  const b = version(to);
  if (!a || !b) return 'other';
  if (a[0] !== b[0]) return 'major';
  if (a[1] !== b[1]) return 'minor';
  return 'patch';
}

const size = { patch: 1, minor: 2, major: 3, other: 3 };

// The highest stable version, or the newest release when tags aren't version numbers.
function latest(releases, ignore) {
  const stable = releases.filter((r) => !r.draft && !r.prerelease && !ignore.includes(r.tag_name));
  if (stable.length === 0) return null;
  if (stable.every((r) => version(r.tag_name))) {
    return stable.sort((x, y) => compare(version(y.tag_name), version(x.tag_name)))[0];
  }
  return stable.sort((x, y) => new Date(y.published_at) - new Date(x.published_at))[0];
}

async function check(ref) {
  const notes = [];

  try {
    await access(new URL(ref.page, root));
  } catch {
    notes.push(`\`page\` points to \`${ref.page}\`, which doesn't exist in this repository.`);
  }

  const reviewedDays = daysSince(ref.reviewed);
  if (reviewedDays > config.reviewEveryDays) {
    notes.push(`Last reviewed ${ref.reviewed}, ${reviewedDays} days ago. Review is due every ${config.reviewEveryDays} days.`);
  }

  const repo = await get(`/repos/${ref.repo}`);
  if (!repo) {
    notes.push('Repository not found. It may have been deleted or made private. Choose a replacement.');
    return notes;
  }
  if (repo.full_name.toLowerCase() !== ref.repo.toLowerCase()) {
    notes.push(`Moved to [${repo.full_name}](${repo.html_url}). Update \`repo\` here and the links on the page.`);
  }
  if (repo.archived) {
    notes.push('Archived by its owner. Choose a replacement.');
  } else if (daysSince(repo.pushed_at) > config.dormantAfterDays) {
    notes.push(`No commits since ${day(repo.pushed_at)}. Check it is still maintained.`);
  }

  const releases = (await get(`/repos/${ref.repo}/releases?per_page=30`)) ?? [];
  const newest = latest(releases, ref.ignoreTags ?? []);
  if (newest && !ref.release) {
    notes.push(`Now publishes releases. The latest is [${newest.tag_name}](${newest.html_url}). Record it in \`release\`.`);
  } else if (newest && newest.tag_name !== ref.release) {
    const change = step(ref.release, newest.tag_name);
    if (size[change] >= size[ref.notify ?? 'minor']) {
      const kind = change === 'other' ? 'New release' : `New ${change} release`;
      notes.push(`${kind} [${newest.tag_name}](${newest.html_url}), published ${day(newest.published_at)}. We reviewed ${ref.release}.`);
    }
  } else if (!newest && ref.release) {
    notes.push(`We recorded release ${ref.release}, but the repository no longer lists any stable release.`);
  }

  return notes;
}

const lines = [];
let findings = 0;
for (const ref of config.references) {
  const notes = await check(ref);
  if (notes.length === 0) continue;
  findings += 1;
  lines.push(`### ${ref.name}`, '', `[${ref.repo}](https://github.com/${ref.repo}), used on \`${ref.page}\` as ${ref.use}.`, '');
  lines.push(...notes.map((note) => `- ${note}`), '');
}

const total = config.references.length;
const summary = findings === 0
  ? `Checked ${total} references on ${day(today)}. Nothing needs a look.`
  : `Checked ${total} references on ${day(today)}. ${findings} need${findings === 1 ? 's' : ''} a look.`;

console.log([summary, '', ...lines].join('\n').trimEnd());
if (findings > 0) console.log('\nTo close this out, follow "Reviewing the references" in MAINTAINING.md.');

if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `findings=${findings}\n`);
