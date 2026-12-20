# Flooferville Pet Vacations

Marketing site for a pet sitting service in North County San Diego. Built with the Next.js App Router, TypeScript, and Tailwind CSS.

## Development

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` and `npx tsc --noEmit --incremental false` for local checks.

## Launch Checklist

- Set `SITE_URL` to the final public HTTPS origin. Without it, the preview is marked `noindex` and the sitemap is empty. With it, canonical URLs, the sitemap, and social sharing tags use that origin.
- Set `BUSINESS_PHONE` to the public number, including the country code. Until then, call buttons take visitors to the contact page without dialing a placeholder.
- Confirm service descriptions, coverage, and business policies before launch. Shared copy lives in [app/site.ts](app/site.ts).
- Connect the [inquiry form](app/contact/inquiry-form.tsx) to a server-side SendGrid integration. Validate and rate-limit requests on the server, keep credentials server-side, and confirm delivery before showing a success message. The current form does not send or store submissions.

## Brand Assets

The original [hero PNG](public/hero-bg.png) is retained for editing. The site serves the [desktop WebP](public/hero-bg.webp) or [mobile WebP](public/hero-bg-mobile.webp), and uses a separate [JPEG](public/share.jpg) for link previews.
