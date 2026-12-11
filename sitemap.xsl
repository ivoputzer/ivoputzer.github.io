<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>@ivoputzer | Sitemap</title>
        <style>
          :root {
            color-scheme: light dark;
            --bg: #ffffff;
            --bg-alt: #f6f7f9;
            --fg: #22252a;
            --fg-muted: #596167;
            --border: #e5e8eb;
            --brand: #ff335f;
            --teal: #43a9a3;
            --font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #1d1f21;
              --bg-alt: #25272a;
              --fg: #eceeef;
              --fg-muted: #9aa2a9;
              --border: #32363b;
              --brand: #ff5277;
            }
          }
          * { box-sizing: border-box; }
          ::selection { background: var(--teal); color: #fff; }
          body {
            max-width: 46rem;
            margin: 0 auto;
            padding: 1.5rem 1.25rem 3rem;
            background: var(--bg);
            color: var(--fg);
            font: 400 1.0625rem/1.7 var(--font-sans);
            -webkit-font-smoothing: antialiased;
          }
          header {
            padding-bottom: 1.25rem;
            border-bottom: 1px solid var(--border);
            margin-bottom: 1.5rem;
          }
          header h1 { margin: 0 0 0.25rem; font-size: 1.65rem; }
          header h1 a { text-decoration: none; }
          header p { margin: 0; color: var(--fg-muted); }
          a { color: var(--fg); text-decoration: underline; text-decoration-color: var(--brand); text-underline-offset: 0.2em; }
          a:hover { color: var(--brand); }
          table { width: 100%; border-collapse: collapse; font-size: 0.925rem; }
          th, td { padding: 0.55rem 0.75rem; border-bottom: 1px solid var(--border); text-align: left; }
          th { border-bottom-width: 2px; font-weight: 700; }
          td:first-child { font-family: var(--font-mono); font-size: 0.85rem; color: var(--fg-muted); white-space: nowrap; }
          td:last-child { font-family: var(--font-mono); font-size: 0.85rem; color: var(--fg-muted); white-space: nowrap; }
          td a { word-break: break-word; }
        </style>
      </head>
      <body>
        <header>
          <h1><a href="https://ivoputzer.github.io/">@ivoputzer</a></h1>
          <p>XML Sitemap containing <strong><xsl:value-of select="count(/sm:urlset/sm:url)"/></strong> URLs.</p>
        </header>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>URL</th>
              <th>Last Modified</th>
            </tr>
          </thead>
          <tbody>
            <xsl:for-each select="/sm:urlset/sm:url">
              <tr>
                <td><xsl:value-of select="position()"/></td>
                <td>
                  <a>
                    <xsl:attribute name="href"><xsl:value-of select="sm:loc"/></xsl:attribute>
                    <xsl:value-of select="sm:loc"/>
                  </a>
                </td>
                <td><xsl:value-of select="sm:lastmod"/></td>
              </tr>
            </xsl:for-each>
          </tbody>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
