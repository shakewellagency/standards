# Laravel

**We build from:**

- [Laravel Boost](https://github.com/laravel/boost) by Laravel (MIT). Reviewed at v2.11.2.
- [Laravel Pint](https://github.com/laravel/pint) by Laravel (MIT). Reviewed at v1.33.0.
- [Spatie's Laravel and PHP guidelines](https://spatie.be/guidelines/laravel), packaged for coding agents as [guidelines-skills](https://github.com/spatie/guidelines-skills) (MIT). Reviewed at 1.1.0.
- The [Laravel documentation](https://laravel.com/docs) ([source](https://github.com/laravel/docs), MIT).

**How we use them:** Boost is the Baseline for coding agents. Pint is Enforced. Spatie's guidelines and the Laravel documentation are the Reference: the default answer in code review when two approaches both work.

## What they cover

- **Boost** gives a coding agent Laravel's own guidelines and skills for the packages the project has installed, plus tools to inspect the application and search the documentation.
- **Pint** fixes PHP code style. Its default preset is Laravel's own.
- **Spatie's guidelines** are short conventions with examples: types, docblocks, control flow, configuration, routing, controllers, validation, Blade templates, authorisation and naming. They start from the same place we do: where Laravel documents a way to do something, do it that way.
- **The Laravel documentation** settles how a feature is meant to be used.

## On every project

1. **Install Boost** as a development dependency and run its installer.

   ```sh
   composer require laravel/boost --dev
   php artisan boost:install
   ```

   Boost writes its guidelines inside its own block in `AGENTS.md` and leaves the rest of the file alone, so it works beside the Shakewell [agent instructions](../templates/AGENTS.md).

2. **Keep Boost current.** Run it after you update Composer packages:

   ```sh
   php artisan boost:update
   ```

3. **Run Pint in CI on every pull request.** A failure blocks the merge. Pint ships with new Laravel applications. On an older project, add it with `composer require laravel/pint --dev`.

   ```sh
   ./vendor/bin/pint --test
   ```

   Before you commit, `./vendor/bin/pint --dirty` fixes the files you changed.

4. **In review,** link to the guideline or documentation page you are relying on instead of restating it.
5. **Use the tools Laravel ships with before adding a package.**

## Shakewell rules

- **Keep client details out of documentation searches.** Boost's Search Docs tool sends the agent's query to a service Laravel hosts. Ask about the feature, not the client.
- **When the references disagree,** Pint decides formatting, the Laravel documentation decides how a feature is used, and Spatie's guidelines apply where neither says.
- **Spatie's Laravel and PHP guidelines only.** Its JavaScript, security and version control guidelines describe Spatie's own practice. We don't adopt those.
- **Carried over from the reference this page used before:** validation in Form Request classes, business logic in service classes, eager loading instead of queries in Blade, and `config()` instead of `env()` outside config files.
- **A public Laravel package** follows the same "no client content" rule as every other public Shakewell repository.
