# Microsoft Entra · Learn mirror

Browse the [published English documentation](docs/) or see [workflow runs](../../actions). This standalone public archive retains its original article paths and Git history. It is not an official Microsoft service.

- Incremental sync at 01:50, 07:50, 13:50 and 19:50 UTC. The crawler uses Learn sitemaps, seed URLs, source filters and ETags. An incomplete sync or failed validation does not publish a partial snapshot.
- Monday 10:37 UTC: seven-day Markdown digest in the Actions summary and as a 14-day artifact. Reports start at `v3-baseline` and ignore the link migration. The [review rules](CLASSIFICATION.md) rank changes by impact and show the previous and current wording.
- Links to captured pages use relative Markdown paths. Other destinations and screenshots refer to Microsoft Learn. Images are live, not archived, and may change or disappear independently of the Markdown.

## Local checks

Use the exact Node LTS patch in `.node-version` and a full checkout with tags. Run `node --test links.test.mjs classify.test.mjs`, `node scripts/validate.mjs` and `node digest.mjs`. For a refresh, run `node vendor/learn-mirror.cjs` followed by `node links.mjs` and validate before committing. No npm packages or private dependencies are required.

CI validates full SHA pins and version comments. Minimum ages: 7 days for official actions and Node, 14 days for other external actions, 30 days for a new Active LTS major. Node 26.15.1 is a specific exception for the [critical JSON.parse fix](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability). Weekly dependency reviews and manual-merge Renovate configuration are included. Renovate must be enabled separately.

## Attribution

Based on [Merill Fernando’s Entra mirror](https://github.com/merill/entra-docs-mirror) and an adapted copy of [learn-mirror](https://github.com/merill/learn-mirror) ([MIT](vendor/LICENSE)). The crawler code license does not apply to documentation. Content © Microsoft, published on [Microsoft Learn](https://learn.microsoft.com/en-us/entra/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Markdown has been adapted for GitHub links and incremental tracking. Source references are preserved in page metadata and tracking state.
