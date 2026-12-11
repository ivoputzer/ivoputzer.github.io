<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="/atom:feed/atom:title"/> | Atom Feed</title>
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
          .notice {
            background: var(--bg-alt);
            border: 1px solid var(--border);
            border-left: 4px solid var(--brand);
            border-radius: 4px;
            padding: 0.85rem 1rem;
            margin-bottom: 2rem;
            font-size: 0.925rem;
            color: var(--fg-muted);
          }
          .notice code { font-family: var(--font-mono); color: var(--fg); }
          ul { list-style: none; padding: 0; margin: 0; }
          li { padding: 0.85rem 0; border-bottom: 1px solid var(--border); }
          li:last-child { border-bottom: 0; }
          time {
            display: block;
            font-family: var(--font-mono);
            font-size: 0.825rem;
            color: var(--fg-muted);
          }
          h2 { margin: 0.2rem 0 0.35rem; font-size: 1.15rem; line-height: 1.3; }
          a { color: var(--fg); text-decoration: underline; text-decoration-color: var(--brand); text-underline-offset: 0.2em; }
          a:hover { color: var(--brand); }
          .summary { margin: 0; font-size: 0.95rem; color: var(--fg-muted); }
        </style>
      </head>
      <body>
        <header>
          <h1>
            <a>
              <xsl:attribute name="href">
                <xsl:value-of select="/atom:feed/atom:link[@rel='alternate']/@href"/>
              </xsl:attribute>
              <xsl:value-of select="/atom:feed/atom:title"/>
            </a>
          </h1>
          <p><xsl:value-of select="/atom:feed/atom:subtitle"/></p>
        </header>
        <p class="notice">
          This is an Atom web feed. Copy <code>https://ivoputzer.github.io/feed.xml</code> into your RSS reader to subscribe, or <a href="https://ivoputzer.github.io/">visit the site</a>.
        </p>
        <ul>
          <xsl:for-each select="/atom:feed/atom:entry">
            <li>
              <time><xsl:value-of select="substring(atom:published, 1, 10)"/></time>
              <h2>
                <a>
                  <xsl:attribute name="href">
                    <xsl:value-of select="atom:link[@rel='alternate']/@href"/>
                  </xsl:attribute>
                  <xsl:value-of select="atom:title"/>
                </a>
              </h2>
              <xsl:if test="atom:summary">
                <p class="summary"><xsl:value-of select="atom:summary"/></p>
              </xsl:if>
            </li>
          </xsl:for-each>
        </ul>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
