# Agent instructions

This project follows the [Shakewell standards](https://github.com/shakewellagency/standards). Delete the sections for stacks this project doesn't use, then add the project's own notes at the end.

## Always

- **Web platform.** For any HTML, CSS or browser JavaScript, use the `modern-web-guidance` skill. Search it before you write the code and follow the guide it returns, including its fallback. Don't turn on Origin Trial or volatile features.
- **Interfaces.** Build and review interfaces against the [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/AGENTS.md). Skip its Vercel-specific copywriting rules and use this project's tone of voice.
- **Accessibility first.** Keyboard access, visible focus and contrast win over a visual preference.
- **No client content in public places.** No client, staff or host names, ids, account numbers or secrets in a public repository: not in code, comments, tests, fixtures, commit messages or docs.
- **Say when you can't follow a standard.** Name the standard and the reason in your summary of the change, and add it to the project's README. Don't work around it quietly.

## WordPress

- Follow the [WordPress Coding Standards](https://github.com/WordPress/WordPress-Coding-Standards). Run the project's PHP_CodeSniffer command (`composer lint` in projects built from our template) and fix what it reports before you finish.
- On every action that changes something: capability check, nonce check, sanitise input, escape output late, prepared SQL. No secrets in options or logs.
- Prefix every global: functions, classes, constants, options, transients, hooks and handles.
- A new plugin starts from [shakewell-plugin-template](https://github.com/shakewellagency/shakewell-plugin-template) and follows the rules in its README.

## Laravel

- Follow the guidelines [Laravel Boost](https://github.com/laravel/boost) installs in this project, and use its documentation search before you write code against Laravel or one of its packages. Keep client names and details out of the queries.
- After changing PHP files, run `vendor/bin/pint --dirty` and keep what it fixes.
- Where the Laravel documentation doesn't settle a question, follow [Spatie's Laravel and PHP guidelines](https://spatie.be/guidelines/laravel).
- Validation in Form Request classes, business logic in service classes, eager loading instead of queries in Blade, and `config()` instead of `env()` outside config files.
- Use the tools Laravel ships with before adding a package.

## React and Next.js

- Follow the project structure and conventions in [Bulletproof React](https://github.com/alan2207/bulletproof-react). Match the structure this project already has before you introduce a new one.

## This project

<!-- Stack, the commands to run, and anything specific to this project. -->
