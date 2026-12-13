import { InputPathToUrlTransformPlugin } from '@11ty/eleventy'
import { eleventyImageTransformPlugin } from '@11ty/eleventy-img'

import syntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight'

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(InputPathToUrlTransformPlugin)
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ['webp'],
    widths: [696, 1392],
    htmlOptions: {
      imgAttributes: {
        sizes: '(max-width: 720px) 100vw, 696px',
        decoding: 'async',
      },
    },
  })
  eleventyConfig.addPlugin(syntaxHighlight)

  eleventyConfig.addPassthroughCopy('avatar.jpeg')
  eleventyConfig.addPassthroughCopy('favicon.png')
  eleventyConfig.addPassthroughCopy('apple-touch-icon.png')
  eleventyConfig.addPassthroughCopy('feed.xsl')
  eleventyConfig.addPassthroughCopy('sitemap.xsl')
  eleventyConfig.addPassthroughCopy('robots.txt')

  eleventyConfig.addPreprocessor('drafts', '*', (data) => {
    if (data.draft) return false
  })

  eleventyConfig.addFilter('pinned', (posts = []) => posts.filter(p => p.data.pinned))
  eleventyConfig.addFilter('unpinned', (posts = []) => posts.filter(p => !p.data.pinned))
  eleventyConfig.addFilter('readingTime', (html = '') => {
    const words = html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length
    return Math.max(1, Math.round(words / 220))
  })

  eleventyConfig.addShortcode('year', () => new Date().getFullYear())

  eleventyConfig.addCollection('posts', api => api.getFilteredByGlob('blog/*/*.md'))
  eleventyConfig.addCollection('books', api => api.getFilteredByGlob('books/**/*.md'))
  eleventyConfig.addCollection('work', api => api.getFilteredByGlob('work/**/*.md'))

  eleventyConfig.addFilter('postsCitingIsbn', (posts = [], isbn13) =>
    !isbn13 ? [] : posts.filter((p) => Array.isArray(p.data.books) && p.data.books.map(String).includes(String(isbn13)))
  )

  eleventyConfig.addFilter('workForPost', (work = [], postSlug) =>
    !postSlug ? [] : work.filter((item) => Array.isArray(item.data.related) && item.data.related.includes(postSlug))
  )


  eleventyConfig.addFilter('bySlugs', (collection = [], slugs = []) => {
  if (!Array.isArray(slugs) || !slugs.length) return []
  const bySlug = new Map(collection.map(item => [item.data.slug || item.fileSlug, item]))
  return slugs.map(slug => bySlug.get(slug)).filter(Boolean)
})

  eleventyConfig.addFilter('byIsbns', (books = [], isbns = []) => {
    if (!Array.isArray(isbns) || !isbns.length) return []
    const byIsbn = new Map(books.map(book => [String(book.data.isbn13), book]))
    return isbns.map(isbn => byIsbn.get(String(isbn))).filter(Boolean)
  })

  return { dir: { input: '.' } }
}
