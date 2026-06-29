#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditChangelogRssDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-changelog-rss-doctor

Audit API changelog/RSS/Atom docs for subscription discovery, stable feed URLs, entry metadata, change categories, breaking changes, deprecations, migration guidance, archives, notifications, cache/rate limits, authenticity, metrics, and ownership.

Usage:\n  api-changelog-rss-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditChangelogRssDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-changelog-rss-doctor: ${e.message}`);process.exit(2)}
