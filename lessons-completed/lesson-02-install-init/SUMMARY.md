# Lesson 2: Installing & Initializing OpenSpec

**Completed:** 2026-02-23

## Key Concepts Learned

- **Installation**: OpenSpec is installed via `npm install -g @fission-ai/openspec@latest`
- **Initialization**: `openspec init` sets up the `openspec/` directory and tool integrations
- **config.yaml**: Central configuration file defining schema, context, and rules
- **Dual command context**: Course commands (`/openspec-mastery`) vs OpenSpec commands (`/opsx:*`)
- **Claude Code integration**: OpenSpec generates skills and slash commands for Claude Code automatically
- **Generated structure**: `openspec/changes/`, `openspec/specs/`, and `.claude/skills/` + `.claude/commands/opsx/`

## Generated Artifacts

- 10 Claude Code skills (explore, new-change, continue-change, ff-change, apply-change, verify-change, archive-change, bulk-archive, sync-specs, onboard)
- 10 slash commands under `/opsx:*`
- `openspec/config.yaml` with `spec-driven` schema
