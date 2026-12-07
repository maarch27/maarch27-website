# Maarch27 website

One website that adapts automatically to computers, tablets and phones (the layout changes at screen widths
960px and 560px in `globals.css`). Nothing separate to maintain for phone.

## Where to change things

Only these files make up the live website. Edit them, nothing else.

| What | File |
| --- | --- |
| All text, sections, photos, reels, brands, services | `app/page.tsx` (top of the file has the lists) |
| Colours, fonts, spacing, shapes, phone layout | `globals.css` |
| Page title and description (Google, link previews) | `app/layout.tsx` |
| Photos | `public/image/` (or drop new ones in `image/`, they are copied automatically) |
| Brand logos | `public/brands/` |
| Screenshots (Instagram, TikTok) | `public/stats/` |

Files at the top level named `page.tsx` or `layout.tsx` were old copies and have been removed: only the ones
inside `app/` count.

## Handy edits in `app/page.tsx`

- First-page photo: `HERO` near the top.
- Reels and their categories: the `reels` list.
- "More about me" text: `meIntro` and `meFacets`.
- Email address: `email`.

## Commands

- `npm run dev` : preview on your computer at http://localhost:3000 (open the same address on your phone through the Codespace port link to check mobile)
- `npm run covers` : download the real Instagram covers for the reels
- Publish: `git add -A`, `git commit -m "what changed"`, `git push origin main`. Vercel updates the live site after about a minute.

## Inquiry form

The form posts to FormSubmit and sends to the email in `app/page.tsx`. On the very first test message,
FormSubmit emails an "Activate Form" button to that address: click it once.

## Inquiry form (emails to your Gmail)
- Default: FormSubmit. After the first test message, open the "Activate form" email in Gmail (check Spam) and click it once.
- Recommended, no activation: get a free key at https://web3forms.com (enter your email, the key arrives by mail), then in Vercel > Project > Settings > Environment Variables add `NEXT_PUBLIC_WEB3FORMS_KEY` = your key, and Redeploy.

## Christmas look
Black cherry and gold. The styling is the "CHRISTMAS 2026" and "LOOK" blocks in `globals.css`. Delete both blocks plus the `<Snow />`, `<Lights />`, `pattern` and `glitter` lines in `app/page.tsx` to go back to the ivory look.
Posts tagged `xmas: true` in the `reels` list appear in "The Christmas edit" and the Christmas tab.

## Booking and paid calls
In `app/page.tsx`, above `function Booking`: `CALL_PRICE`, `CALL_HOURS` (14, 15, 16 = 2pm to 4pm France time), `CALL_DAYS` (Tue, Wed, Thu), `NOTICE_HOURS` (24) and `PAY_LINK`.
Paste a Stripe or PayPal payment link into `PAY_LINK` and visitors see a "Pay to confirm" button after sending a request. The booked days are only for the look, you confirm each call yourself once paid. Christmas break 24 Dec to 1 Jan is `isBreak`.

## Inquiry form
Sends to your Gmail through Web3Forms (key in `W3F_KEY`, no activation email needed).
