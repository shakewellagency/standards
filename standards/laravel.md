# Laravel

**We build from:** [Laravel best practices](https://github.com/alexeymezenin/laravel-best-practices) by Alexey Mezenin.

**How we use it:** Reference. It is the default answer in code review when two approaches both work.

## What it covers

Short rules, each with a bad and a good example: single responsibility, validation in Form Request classes, business logic in service classes, Eloquent and collections over raw queries, eager loading instead of queries in Blade, mass assignment, chunking large data sets, config and language files instead of text in code, Laravel naming conventions, the service container instead of `new`, and `config()` instead of reading `.env` directly.

## On every project

1. Read it once before your first Laravel pull request at Shakewell.
2. In review, link to the rule you are relying on instead of restating it.
3. Use the tools Laravel ships with before adding a package.

## Shakewell rules

None recorded yet. Follow the reference as written. A public Laravel package follows the same "no client content" rule as every other public Shakewell repository.
