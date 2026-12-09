<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>SHAH ABDUL MAZID - XML Sitemap</title>
        <style>
          :root {
            color-scheme: dark;
          }
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Plus Jakarta Sans", sans-serif;
            background: #060911;
            color: #e2e8f0;
            min-height: 100vh;
            padding: 40px 20px;
            line-height: 1.5;
          }
          .wrap {
            max-width: 960px;
            margin: 0 auto;
          }
          .header-card {
            background: #0c1220;
            border: 1px solid #1e293b;
            border-radius: 14px;
            padding: 28px 30px 22px;
            margin-bottom: 22px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
          }
          .badges-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 18px;
          }
          .badge-std {
            display: inline-flex;
            align-items: center;
            padding: 4px 12px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
            color: #60a5fa;
            background: rgba(59, 130, 246, 0.12);
            border: 1px solid rgba(59, 130, 246, 0.28);
          }
          .badge-count {
            display: inline-flex;
            align-items: center;
            padding: 4px 12px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
            color: #34d399;
            background: rgba(16, 185, 129, 0.12);
            border: 1px solid rgba(16, 185, 129, 0.28);
          }
          h1 {
            font-size: 26px;
            font-weight: 800;
            letter-spacing: -0.02em;
            color: #f8fafc;
            margin-bottom: 8px;
          }
          .desc {
            font-size: 14px;
            color: #94a3b8;
            margin-bottom: 22px;
          }
          .desc .domain {
            color: #38bdf8;
            font-weight: 600;
          }
          .header-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            flex-wrap: wrap;
            padding-top: 18px;
            border-top: 1px solid #1e293b;
          }
          .credit {
            font-size: 13px;
            color: #94a3b8;
          }
          .credit strong {
            color: #f8fafc;
            font-weight: 700;
          }
          .btn-group {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
          }
          .btn {
            display: inline-flex;
            align-items: center;
            padding: 6px 14px;
            border-radius: 8px;
            font-size: 12.5px;
            font-weight: 600;
            text-decoration: none;
            color: #7dd3fc;
            background: rgba(56, 189, 248, 0.08);
            border: 1px solid rgba(56, 189, 248, 0.22);
            transition: all 0.2s ease;
          }
          .btn:hover {
            background: rgba(56, 189, 248, 0.18);
            border-color: rgba(56, 189, 248, 0.45);
            color: #e0f2fe;
          }
          .table-card {
            background: #0c1220;
            border: 1px solid #1e293b;
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
          }
          table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
          }
          thead th {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #64748b;
            padding: 14px 20px;
            background: rgba(15, 23, 42, 0.6);
            border-bottom: 1px solid #1e293b;
          }
          tbody td {
            padding: 14px 20px;
            font-size: 13.5px;
            color: #cbd5e1;
            border-bottom: 1px solid rgba(30, 41, 59, 0.6);
          }
          tbody tr:last-child td {
            border-bottom: none;
          }
          tbody tr:hover {
            background: rgba(56, 189, 248, 0.04);
          }
          .url-link {
            color: #38bdf8;
            text-decoration: none;
            font-weight: 500;
            word-break: break-all;
          }
          .url-link:hover {
            text-decoration: underline;
            color: #7dd3fc;
          }
          .priority-pill {
            display: inline-block;
            padding: 2px 9px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            color: #60a5fa;
            background: rgba(59, 130, 246, 0.14);
            border: 1px solid rgba(59, 130, 246, 0.25);
          }
          .bottom-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-top: 16px;
            padding: 0 4px;
            font-size: 12px;
            color: #64748b;
          }
          .bottom-meta .brand {
            color: #38bdf8;
            font-weight: 600;
          }
          @media (max-width: 680px) {
            body {
              padding: 20px 12px;
            }
            .header-card {
              padding: 20px 18px;
            }
            thead th, tbody td {
              padding: 12px 12px;
              font-size: 12.5px;
            }
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="header-card">
            <div class="badges-row">
              <span class="badge-std">Sitemaps 0.9 Standard</span>
              <span class="badge-count">
                <xsl:value-of select="count(s:urlset/s:url)"/> Canonical Public URLs
              </span>
            </div>
            <h1>SHAH ABDUL MAZID - XML Sitemap</h1>
            <p class="desc">
              Public crawler index for <span class="domain">shahabdulmazidezan.me</span> . Private dashboard and internal API endpoints are excluded.
            </p>
            <div class="header-footer">
              <div class="credit">
                Engineered by <strong>Shah Abdul Mazid</strong> (AI &amp; ML Engineer)
              </div>
              <div class="btn-group">
                <a class="btn" href="https://shahabdulmazidezan.me/home">Portfolio</a>
                <a class="btn" href="https://github.com/Shah-Abdul-Mazid" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a class="btn" href="https://www.linkedin.com/in/shahabdulmazid" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a class="btn" href="/sitemap-raw.xml">Raw XML</a>
              </div>
            </div>
          </div>

          <div class="table-card">
            <table>
              <thead>
                <tr>
                  <th>URL</th>
                  <th>Priority</th>
                  <th>Change Freq</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="s:urlset/s:url">
                  <tr>
                    <td>
                      <a class="url-link">
                        <xsl:attribute name="href">
                          <xsl:value-of select="s:loc"/>
                        </xsl:attribute>
                        <xsl:value-of select="s:loc"/>
                      </a>
                    </td>
                    <td>
                      <span class="priority-pill">
                        <xsl:value-of select="s:priority"/>
                      </span>
                    </td>
                    <td>
                      <xsl:value-of select="s:changefreq"/>
                    </td>
                    <td>
                      <xsl:value-of select="s:lastmod"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>

          <div class="bottom-meta">
            <span>Generated for <span class="brand">SHAH ABDUL MAZID</span></span>
            <span>Search crawlers automatically receive application/xml</span>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
