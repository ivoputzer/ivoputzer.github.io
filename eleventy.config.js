import { InputPathToUrlTransformPlugin } from '@11ty/eleventy'

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(InputPathToUrlTransformPlugin)
  eleventyConfig.addFilter('pinned', (page = []) => page.filter(p => p.data.pinned))
  eleventyConfig.addFilter('unpinned', (page = []) => page.filter(p => !p.data.pinned))
  eleventyConfig.addShortcode('year', () => new Date().getFullYear())
  eleventyConfig.addCollection('articles', api => api.getFilteredByGlob('blog/*/*.md'))
  eleventyConfig.addCollection('library', api => api.getFilteredByGlob('library/*.md'))
  eleventyConfig.addCollection('projects', api => api.getFilteredByGlob('projects/*.md'))
  return { dir: { input: '.' } }
}
