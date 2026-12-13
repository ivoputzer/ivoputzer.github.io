import fs from 'node:fs'
import path from 'node:path'
import Image from '@11ty/eleventy-img'

export default {
  layout: 'post.njk',
  eleventyComputed: {
    title: ({ title, page }) => (title || page.rawInput?.match(/^#\s+(.+)$/m)?.[1] || page.fileSlug).replace(/[`*]/g, ''),
    ogImage: async ({ image, page }) => {
      if (typeof image === 'string' && /^https?:\/\//.test(image)) return image
      const ref = image || page.rawInput?.match(/!\[[^\]]*\]\(([^)\s]+)\)/)?.[1]
      if (!ref || /^https?:\/\//.test(ref) || !page.inputPath || !page.url) return undefined
      const srcPath = path.resolve(path.dirname(page.inputPath), ref)
      if (!fs.existsSync(srcPath)) return undefined
      const metadata = await Image(srcPath, {
        widths: [1200],
        formats: ['jpeg'],
        outputDir: path.join('_site', page.url),
        urlPath: page.url
      })
      return metadata.jpeg[0]?.url
    }
  }
}
