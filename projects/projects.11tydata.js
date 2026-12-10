export default {
  eleventyComputed: {
    title: ({ title, page }) => title || page.rawInput?.match(/^#\s+(.+)$/m)?.[1] || page.fileSlug
  }
}
