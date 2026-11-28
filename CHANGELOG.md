# Changelog

All notable changes to this plugin are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## 1.6.2 — 2026-11-28

### Added

- The local-usage and spend-estimate cards expose a collapsible **Token
  breakdown** with uncached input, cache reads, cache writes, and output. Older
  payloads without `cacheWriteTokens` render that bucket as zero.
- `test/release-consistency.test.mjs` keeps the runtime version, `package.json`,
  market index, changelog, and tarball example in step.

### Changed

- The billing notes state that the long-context tier is chosen from the full
  prompt (uncached input plus cache reads and writes).

### Fixed

- The status payload reports the version read from `package.json` instead of a
  hard-coded `1.6.0` literal.
- The README tarball example names the current package version.

## 1.6.1 — 2026-11-27

### Fixed

- Local usage and estimates now follow DSH's disjoint `TokenUsage` contract.
  `usage.inputTokens` is uncached input only, so the plugin no longer subtracts
  `cacheReadTokens` from it a second time: 1,000 uncached plus 4,000 cache-read
  tokens were recorded as 0 uncached and 1,000 cached, and are now recorded as
  1,000 uncached and 4,000 cached.
- Cache writes are recorded as their own bucket (`cacheWriteTokens`) instead of
  being folded into the uncached input count or dropped.
- The long-context price tier is decided by the full prompt — uncached input
  plus cache reads and writes — rather than by the uncached bucket alone.
  Cache-write tokens are priced at the uncached input price; a provider-specific
  write premium is still not modeled.

## 1.6.0 — 2026-11-10

First public release. Published as `dsh-subscription-balance`; earlier builds
were installed locally under the development name `@local/dsh-subscription-balance`,
which the plugin still accepts when it looks up its own profile row.

### Added

- Sidebar chip, composer pill, and **Settings → Subscription balance** section
  sharing one Host snapshot.
- Exact DeepSeek wallet and API-key balances, Kimi Code quota windows, and
  OpenAI organization costs, each from its own provider surface.
- Provider catalog detected from the Host LLM registry, including routes added
  in **Settings → Models → Add model provider**; unknown routes stay visible as
  usage-only instead of borrowing another provider's balance.
- Provider-neutral price tables with an optional remote `pricingSource` JSON
  document and in-place editing through the Host configuration editor.
- In-place credential configuration that writes through the Host credential
  store and never returns a secret to the page.
- Local usage and priced estimates from this profile's committed session logs.
- Route admission through the Host Connection policy with a same-origin
  fallback, so the loopback routes cannot be driven by a cross-site page.
- `engines.dsh` compatibility range, MIT license, and test coverage for the
  admission policy.
