---
type: Overview
title: Ratchet Overview
description: Universal cross-harness coordinator, swarm, and monotonic ratchet engine for incremental codebase migrations and architectural cleanup.
status: stable
tags: [overview, ratchet, okf]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-26T00:32:29Z"
stale_after: "2027-06-24T00:00:00Z"
---

# Ratchet Overview

**Ratchet** is a universal cross-harness coordinator, swarm, and monotonic ratchet engine for incremental codebase migrations and architectural cleanup.

It ships as a single zero-dependency Go binary (`ratchet`) exposing both a CLI and an MCP stdio server, paired with portable skills that work identically across **Antigravity**, **Claude Code**, and **Codex**.

## Core Architecture

- **Campaign State (`.ratchet/<slug>.json`)**: Stores locked-in architectural decisions, the target design, the monotonic ratchet spec (`baseline`, `currentCeiling`, `target: 0`), auto-detected repository adapters, and every atomic PR slice.
- **Monotonic Ratchet (`ratchet check`)**: Evaluates `glob_count`, `regex_files`, `regex_matches`, or custom `command` metrics and fails CI on any regression (`actual > currentCeiling`).
- **Deterministic Worker Briefs (`ratchet next`)**: Generates the exact 5-step atomic Replace-and-Delete contract (caller grep, strict TDD replacement, 100% caller migration, legacy deletion, ceiling verification) for every PR slice.
- **Auto-Detected Repo Adapters**: Works on any Git repository out of the box and automatically upgrades to `workshop-dev`, `worktrees`, Rulebook, and Northstar when present.

## Documentation Portal

This documentation bundle is authored in canonical **OKF 0.2** under `docs/` and published with an interactive knowledge graph, weighted BM25 search, SHA-256 content digests, and `/llms.txt` agent endpoints at `https://ratchet.helms.ai/docs`.

## Next Steps

- Follow [Installation](installation.md) to install `ratchet` in your agent harness.
