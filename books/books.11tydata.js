export default {
  layout: 'book.njk',
  eleventyComputed: {
    title: ({ title, page }) => title || page.rawInput?.match(/^#\s+(.+)$/m)?.[1] || page.fileSlug
  }
}
