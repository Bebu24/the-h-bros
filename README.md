# THE H BROS!

Website for an eyewear brand that sells over WhatsApp. In Spanish. Work in progress: product names and legal texts are still drafts, and the site is not indexed.

## What it includes

- Catalog with one page per frame.
- A short test that recommends three frames by face shape and style.
- WhatsApp buttons that carry the selected model or the test result.

The test adds up the weight of each answer and compares it with the tags of every product. Questions live in `src/data/questions.ts`, products in `src/data/products.ts` and the scoring in `src/lib/recommend.ts`. Budget does not affect the result; it only goes in the code the customer sends.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `out`. Images are not optimized during the build, so compress them before adding them to `public`.

## Stack

Next.js, React, TypeScript, Tailwind CSS, Lenis, Cloudflare.
