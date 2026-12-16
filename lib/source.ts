import { defineDocs } from 'fumadocs-mdx/macro';
import { type InferPageType, loader } from 'fumadocs-core/source';
import { createElement } from 'react';

// Processed Markdown (for getText('processed')) is included by default.
const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // Load every page up front so `page.data.body` and `toc` stay synchronous.
    async: false,
    // Last Git commit date of each file, used by the sitemap.
    lastModified: true,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: '/',
  source: docs.toFumadocsSource(),
  // `icon` in frontmatter is an emoji, rendered as-is in the sidebar
  icon(icon) {
    if (!icon) return;

    return createElement('span', { role: 'img' }, icon);
  },
});

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `/og/docs/${segments.join('/')}`,
  };
}

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title}

${processed}`;
}
