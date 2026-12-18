# Clancy Lab website

Static site for the Clancy Lab (Centre for Inflammation Research, University of Edinburgh).
Astro + Tailwind 4, Decap CMS, hosted on Netlify. English only.

## Commands

```sh
bun install
bun dev            # http://localhost:4321
bun run build      # output in dist/
bun preview
node scripts/icons.mjs   # regenerate apple-touch-icon.png and og.png from the logo
```

## Where content lives

| What | File |
| --- | --- |
| Fixed facts: lab name, PI name, email, address, profile links, logo choice, `indexable` | `src/data/site.ts` |
| All page text (defaults) | `src/i18n/en.ts` |
| Text the lab edits in the CMS (news, people, publications, positions, research themes, bio) | `src/content/lab.json` (overrides `en.ts`) |
| Logo marks (provisional, Castle Rock K11–K16) | `src/assets/logos/` |
| Pages | `src/views/*.astro`, routed by `src/pages/[...path].astro` |
| CMS config | `public/admin/config.yml` |

No text is hard-coded in views. Placeholders still to fill are marked `TODO` in `site.ts` / `en.ts` and show on the site in a dashed amber box.

## Pages

Home · Research · People · Publications · News · Join us · Contact · Privacy · 404, plus `llms.txt` and a sitemap.

## Netlify

- Project `clancy-lab` in the Ludyx team. Build: `bun run build`, publish `dist`.
- Link this repo to the project (Project configuration → Build & deploy → Link repository) so pushes to `main` deploy.
- CMS, once: enable Identity, set Registration to *Invite only*, enable Git Gateway, invite the editors. Editors log in at `/admin`.
- Each CMS save is a commit on `main`: `git pull` before working locally.

## Launch checklist

- Draft is **noindex**: remove the `X-Robots-Tag` header in `netlify.toml` and set `indexable: true` in `src/data/site.ts`.
- Set the real domain in `astro.config.mjs`, `src/data/site.ts`, `public/robots.txt` and `public/admin/config.yml`.
- Fill every `TODO` (PI name confirmation, email, bio, profile links, photos, research wording).
- Pick the final logo (`site.logo`) and rerun `node scripts/icons.mjs`.
