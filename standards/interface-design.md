# Interface design

**We build from:** [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) by Vercel (MIT).

**How we use it:** Checklist, for designers and developers. Work through it at design handover and again before a client sees the build.

## What it covers

The decisions that make an interface feel right: interactions (keyboard access, focus, hit targets, loading states), animation, layout, content (labels, empty and error states), forms, performance, and visual design (shadows, borders, radii, contrast). Most of it applies to any stack. Some items are specific to React and Next.js.

## On every project

1. **Design.** Check each component and screen against the Interactions, Content, Forms and Design sections before handover.
2. **Build.** Give coding agents the same rules. Either install the review skill:

   ```sh
   npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
   ```

   or add the guidelines' own [AGENTS.md](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/AGENTS.md) to the project.
3. **Review.** Before client review, go through the whole checklist on the built pages. Write down anything left out on purpose.

## Shakewell rules

- **Skip the "Vercel-specific" section.** Its copywriting rules are Vercel's own voice. Use the client's.
- **Accessibility first.** Where a visual preference conflicts with keyboard access, visible focus or contrast, the accessible option wins.
- **Build it the baseline way, then review it here.** [Modern Web Guidance](web-platform.md) has guides for UI components, behaviours and visual design. Use those to build, and this checklist to review.

## Watching

[Astryx](https://github.com/meta/astryx) is Meta's open source design system: React 19 components, themes and templates under an MIT licence. It is a useful reference for component patterns and theming. It is still in beta, so we don't build client work on it yet.
