export default function (eleventyConfig) {
  eleventyConfig.ignores.add('readme.md')

  return {
    dir: {
      input: '.'
    }
  }
}
