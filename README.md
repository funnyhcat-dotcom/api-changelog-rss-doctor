# api-changelog-rss-doctor

A zero-dependency CLI that audits API changelog, RSS, and Atom documentation before developers miss breaking changes or deprecations.

It checks feed discovery, stable feed URLs, entry metadata, change categories, breaking-change policy, deprecation/sunset timelines, impacted endpoints, migration guidance, machine-readable examples, archive pagination, notification channels, authenticity, cache/rate limits, metrics, and ownership.

## Quick start

```bash
npx api-changelog-rss-doctor docs/changelog.md
```

## Checks

- RSS/Atom/feed discovery and subscription instructions
- stable canonical feed URL
- entry metadata: title, date, updated, version, GUID/permalink, author
- added/changed/fixed/deprecated/removed/security/breaking categories
- breaking-change criteria and notice period
- deprecation, sunset, EOL, retirement, and removal dates
- impacted API endpoints, SDKs, webhooks, fields, parameters, headers
- migration steps and before/after examples
- RSS/Atom/XML/JSON examples
- archive, history, pagination/cursor, since/from-date backfill
- email, feed, webhook, Slack/status page/dashboard notifications
- HTTPS canonical source, signature/checksum/integrity guidance
- ETag, Last-Modified, TTL, polling interval, and rate limits
- owner and review cadence
- freshness, broken links, subscriber, open/click, and feed error metrics

## CI

```bash
api-changelog-rss-doctor docs/changelog.md --min-score 85
```

## License

MIT
