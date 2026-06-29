# API Changelog and RSS Feed Policy

## Feed Discovery
The canonical API changelog is published at `https://api.example.com/changelog` with RSS and Atom subscription links. Browsers and feed readers can discover the stable feed URL through `link rel="alternate"` autodiscovery. Supported feeds: `/changelog.xml`, `/feed.atom`, and `/rss`.

## Entry Metadata and Categories
Every entry includes title, published date, updated timestamp, semantic version, category, author, GUID, permalink, and affected product. Categories are: added, changed, fixed, deprecated, removed, security, maintenance, feature, bug, and breaking change.

## Impact, Breaking Changes, Deprecation
Breaking changes are backward incompatible API, SDK, webhook, field, parameter, or header changes. Major breaking changes require 180 days minimum notice. Deprecation entries include sunset timeline, end of life / EOL, retirement notice, removal date, impacted endpoints, impacted SDKs, affected webhook events, and customer scope.

## Migration Guidance
Each breaking or deprecated item has migration steps, before/after examples, replacement endpoint, alternative field, upgrade path, and validation checklist.

```xml
<rss version="2.0">
  <channel>
    <item>
      <title>v2 invoices endpoint adds cursor pagination</title>
      <guid>chg_2026_06_29_invoices_cursor</guid>
      <pubDate>Mon, 29 Jun 2026 10:00:00 GMT</pubDate>
      <category>changed</category>
      <link>https://api.example.com/changelog/invoices-cursor</link>
    </item>
  </channel>
</rss>
```

## Archive, Backfill, and Cache
The archive keeps full history. Older changes are available with pagination using `cursor`, `limit`, `since`, and `from date` parameters. Feed clients should poll every 15 minutes, honor ETag, Last-Modified, If-Modified-Since, 304 responses, TTL, and documented rate limit.

## Notifications and Authenticity
Developers can subscribe by email, RSS, Atom, webhook, Slack, status page, dashboard, and notification center. The canonical HTTPS feed is verified; release bundles include checksum/signature metadata and integrity guidance to avoid spoofed feeds.

## Ownership and Metrics
Owner: Developer Experience with Docs, Product, and Engineering review weekly. Metrics dashboard tracks subscriber count, open rate, click rate, feed error rate, broken links, freshness, and changelog notification latency.
