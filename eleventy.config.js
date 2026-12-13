import { InputPathToUrlTransformPlugin } from '@11ty/eleventy'
import { eleventyImageTransformPlugin } from '@11ty/eleventy-img'

import syntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight'

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(InputPathToUrlTransformPlugin)
  eleventyConfig.addPlugin(eleventyImageTransformPlugin)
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

  eleventyConfig.addShortcode('jsonld', function () {
    const { page, site, title, description, tags } = this.ctx
    let schema
    if (page.url === '/' || page.url === '/whoami/') {
      schema = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: site.author,
        alternateName: site.handle,
        url: `${site.url}/`,
        description: site.description,
        sameAs: site.sameAs
      }
    } else if (page.url?.startsWith('/blog/') && page.url !== '/blog/') {
      schema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description: description || site.description,
        datePublished: page.date.toISOString(),
        url: `${site.url}${page.url}`,
        inLanguage: 'en',
        author: {
          '@type': 'Person',
          '@id': `${site.url}/#person`,
          name: site.author,
          url: `${site.url}/`
        },
        ...(tags?.length ? { keywords: tags.join(', ') } : {})
      }
    }
    return schema
      ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
      : ''
  })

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
