# M. R. I. Chowdhury & Associates: homepage

TanStack Start, React 19, Tailwind CSS 4, Nitro and [Liquid Glass UI](https://liquidglass.onemorethink.dev). Needs Node 22+ and pnpm.

    pnpm install
    pnpm dev        # http://localhost:3000
    pnpm build
    pnpm typecheck

## Editing
- All copy, phone numbers, offices, services and videos are in `src/content.ts`.
- Sections are in `src/components`.
- The news bar at the top shows the firm's 8 newest blog posts, read from mrichowdhury.com by `src/news.ts`. A new post appears by itself, usually within about 10 minutes. If the blog can't be reached, `savedNews` in `src/content.ts` is shown instead. If the WordPress site moves to another address, change `BLOG` in `src/news.ts`.
- `src/components/liquid-glass` is the kit's own code (MIT), copied unmodified. Do not edit it; use props and classes.
- The site is always dark: `dark` is set on `<html>`, and the kit uses it to choose label colours. Theme colours (page, panel, primary) are at the top of `src/styles/app.css`.
- Page buttons that can scroll under the header carry `data-glass-skip`, so they do not show through its glass. Give new ones the same. The kit's button melting (`COHESION`) is switched off in `src/components/Header.tsx` for the same reason.

## Deploying to Vercel
Run `npx vercel` in this folder, or push to GitHub and import the repo in Vercel (framework preset: TanStack Start). No environment variables or vercel.json needed.

## Notes
- Inner-page links go to the current mrichowdhury.com until those pages are rebuilt.
- The inquiry form opens WhatsApp with the details filled in; it does not post to the firm's CRM.
- `@ui-sdk/core` and `@ui-sdk/react` are pinned beta versions required by the kit. Do not bump them separately.
- Service photos are from Unsplash. Founder photos are from the firm's current site.
