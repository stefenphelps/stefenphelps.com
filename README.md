# Stefen Phelps' Personal Website

## Development

Use Node.js 22.23.4 or later and npm. Run `npm ci` to install the locked dependencies, then `npm run dev` for local development. Run `npm run check` and `npm run build` before deploying. Preview the static build with `npm run preview`.

Pages live in `src/pages/`, blog posts in `src/content/blog/`, shared components in `src/components/`, and global styles in `src/styles/`. Put files referenced directly by URL, such as videos embedded in Markdown HTML, in `public/`.

The npm override for SVGO 4.1.0 selects the patched CSS parser. Recheck it when upgrading Astro or SVGO. TypeScript stays on 6 while `@astrojs/check` requires 5 or 6.

## Structured Data

`src/components/StructuredData.astro` generates a server-rendered JSON-LD graph through `src/Base.astro`. Every content page includes linked `Person`, `WebSite`, and page entities, with breadcrumbs on subpages. The home and about pages use `ProfilePage`; contact uses `ContactPage`; the HTML Entity Copier includes a `WebApplication`.

Blog posts receive `BlogPosting` markup from their existing frontmatter, including the author, publication date, categories, and hero image when provided. Blog archive pages use `CollectionPage`, `Blog`, and an `ItemList` containing only the posts displayed on that page. Canonical URLs and schema IDs use the production origin and trailing slashes, including for paginated archives and local previews.

New pages using `Base.astro` automatically receive basic markup. Pass `pageType` for a specific page type, `post` for a blog entry, or `posts` and `listStart` for a paginated listing. Use `noindex` to omit canonical and structured data on utility pages like the 404 and contact confirmation. Exclude these routes from the sitemap in `astro.config.mjs`. Update the shared person data if the job title, employer, or linked social profiles change. Modification dates, ratings, and other unavailable facts are deliberately omitted.

Validate changes with `npm run check` and `npm run build`, then inspect the rendered JSON-LD in `dist`. Public URLs can also be checked with the [Schema.org Validator](https://validator.schema.org/) and [Google Rich Results Test](https://search.google.com/test/rich-results).
