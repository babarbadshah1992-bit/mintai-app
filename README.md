This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Assistant Setup

The assistant is disabled until a server-side provider key is configured. Copy `.env.example` to `.env.local`, add an OpenAI API key, and restart the development server. `OPENAI_MODEL` can select a compatible Responses API model. The key is read only by the server route and is not exposed to browser code.

Text questions and optional JPG, PNG, WebP, or PDF uploads are sent to OpenAI for processing. Uploads are not saved by this application. Do not submit sensitive health information unless you have reviewed the provider's current data-handling terms. Responses are educational, may be uncertain, and are not medical advice.

The assistant route enforces request size limits, validates upload types and file signatures, applies a per-process request limit, and times out provider calls. The in-memory limit is best-effort for a single server process; a production multi-instance deployment needs a shared rate limiter.

## Unconnected Features

Product records are fictional, local sample concepts. There is no connected product source or database, so verified prices, availability, budget filtering, affiliate links, accounts, newsletter delivery, and checkout are unavailable. No purchase action is enabled.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
