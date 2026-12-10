import { InputPathToUrlTransformPlugin } from '@11ty/eleventy'

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(InputPathToUrlTransformPlugin)
  eleventyConfig.addFilter('pinned', (posts = []) => posts.filter(p => p.data.pinned))
  eleventyConfig.addShortcode('year', () => new Date().getFullYear())
  return { dir: { input: '.' } }
}
