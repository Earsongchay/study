# Stage 06 — Styling, Fonts, Images & Metadata

## Goal

Style TaskFlow with Tailwind CSS v4, load a font correctly, render an
optimized image, and give every page a correct, distinct browser tab
title using the Metadata API.

## Tailwind CSS v4: no `tailwind.config.js`

TaskFlow's Tailwind setup is two small files, not the JS config file
older tutorials expect:

```mjs
// postcss.config.mjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

```css
/* app/globals.css */
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), system-ui, sans-serif;
}
```

Tailwind v4 is CSS-first: `@import "tailwindcss"` in your global stylesheet
replaces the old `tailwind.config.js` + `@tailwind base/components/utilities`
setup entirely. If you're following older material that has you creating a
JS config file for basic setup, it's teaching Tailwind v3.

## Fonts: `next/font`, not a `<link>` tag

```tsx
// app/layout.tsx
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

`next/font` downloads and self-hosts the font file **at build time** — the
browser never makes a separate request to Google Fonts, which avoids both
a render-blocking network request and a layout shift once the font
arrives. `variable: "--font-geist-sans"` exposes it as a CSS custom
property, which is exactly what `globals.css` reads in
`font-family: var(--font-geist-sans), ...`.

## Images: `next/image`, not `<img>`

The marketing page renders TaskFlow's logo like this:

```tsx
// app/(marketing)/page.tsx
import Image from "next/image";

<Image src="/logo.svg" alt="TaskFlow logo" width={64} height={64} priority />
```

Three things a plain `<img>` tag doesn't give you for free: Next.js
generates correctly-sized output and serves modern formats where
supported, it requires `width`/`height` (or `fill`) up front specifically
to prevent layout shift while the image loads, and `priority` tells Next.js
this image is above the fold and should skip lazy-loading — appropriate
here since it's the first thing visible on the landing page, but wrong to
apply to every image indiscriminately (lazy-loading below-the-fold images
is the whole point of the default behavior).

## Metadata: static vs. dynamic

TaskFlow uses **both** forms, deliberately, so the difference is visible
side by side.

The root layout sets a **title template** — every page's title gets
wrapped with `| TaskFlow` automatically:

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: { template: "%s | TaskFlow", default: "TaskFlow" },
  description: "A small task manager built to learn the Next.js App Router.",
};
```

The tasks list page has a fixed title, so a plain **static** export is
enough:

```tsx
// app/(app)/tasks/page.tsx
export const metadata: Metadata = { title: "Tasks" };
// renders as: "Tasks | TaskFlow"
```

The task detail page's title depends on *which* task you're looking at —
data that isn't known until you read `params` — so it needs
**`generateMetadata`**, an async function instead of a static object:

```tsx
// app/(app)/tasks/[id]/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const task = await getTask(id); // the same cached read from Stage 03

  if (!task) return { title: "Task not found" };
  return { title: task.title };
}
// renders as: "Learn the App Router | TaskFlow" (or similar, per task)
```

Notice `generateMetadata` calls the exact same cached `getTask(id)` the
page component itself calls — Next.js de-duplicates that within a single
request, so this doesn't mean two separate reads.

## Check yourself

<details>
<summary>1. What's the actual difference between Tailwind v4's setup here and the <code>tailwind.config.js</code> approach in older material?</summary>

Tailwind v4 is CSS-first: <code>@import "tailwindcss"</code> in your global stylesheet plus a PostCSS plugin replaces the JS config file and the old <code>@tailwind base/components/utilities</code> directives entirely.
</details>

<details>
<summary>2. Why does <code>next/font</code> avoid a layout shift that a Google Fonts <code>&lt;link&gt;</code> tag wouldn't?</summary>

<code>next/font</code> downloads and self-hosts the font at build time, so the browser never makes a separate, timing-unpredictable network request for it the way a <code>&lt;link&gt;</code> to an external font host would — the font is present from the first render.
</details>

<details>
<summary>3. Why is <code>width</code>/<code>height</code> required on TaskFlow's <code>&lt;Image&gt;</code>, and why does only this one image use <code>priority</code>?</summary>

<code>width</code>/<code>height</code> lets Next.js reserve the correct space before the image loads, preventing layout shift. <code>priority</code> skips lazy-loading for images that are visible immediately (above the fold) — applying it to every image would defeat the point of lazy-loading images the user hasn't scrolled to yet.
</details>

<details>
<summary>4. Why does <code>app/(app)/tasks/[id]/page.tsx</code> need <code>generateMetadata</code> instead of a static <code>export const metadata</code> like the tasks list page has?</summary>

The title depends on which task's <code>id</code> was requested — data only available after reading <code>params</code> and fetching the task — so it has to be computed with an async function rather than declared as a fixed object.
</details>

## Feynman prompt

Explain, without looking, why the tasks list page can use `export const
metadata` but the task detail page can't — tie your answer to what data
each title actually depends on.

## Exercises

- [ ] Add an `opengraph-image` file convention to the marketing route so
      sharing TaskFlow's link on social media shows a real preview image.
- [ ] Remove `priority` from the logo `<Image>`, reload with a throttled
      network in DevTools, and observe the loading behavior change.
- [ ] Give `app/(app)/layout.tsx` its own `generateMetadata` that appends
      something to every `/tasks/*` page's title, and confirm it composes
      correctly with the root layout's title template.
- [ ] Read `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md`.

## Review again

Explain, from memory, which of TaskFlow's three metadata declarations
(root layout, tasks list, task detail) is static and which is dynamic, and
why. Revisit this stage again in 1 day, in 1 week, and in 1 month.
