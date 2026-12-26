---
type: Guide
title: Installation
description: Install Ratchet across Claude Code, OpenAI Codex, and Google Antigravity.
status: stable
tags: [installation, quickstart, ratchet]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-26T00:32:29Z"
stale_after: "2027-06-24T00:00:00Z"
---

# Installation

## Claude Code

```bash
/plugin install ratchet --marketplace Helms-AI/marketplace
```

Or via CLI:

```bash
claude plugin marketplace add Helms-AI/marketplace
claude plugin install ratchet@helms-ai
```

## OpenAI Codex

```bash
codex plugin marketplace add https://github.com/Helms-AI/marketplace
codex plugin add ratchet@helms-ai
```

## Google Antigravity

Copy the vendored `plugins/ratchet` directory into `~/.gemini/config/plugins/ratchet`.

Return to [Ratchet Overview](overview.md).
