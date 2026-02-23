# Lesson 4: Understanding Artifacts in Depth

**Date completed:** 2026-02-23

## Key Concepts Learned

- **Proposal quality**: Motivation should explain "why now", scope should include explicit exclusions ("out of scope"), and impact should note dependencies on existing code
- **Spec quality**: Every requirement needs SHALL/MUST keywords, multiple WHEN/THEN scenarios covering happy path + error cases + edge cases + defaults. 13 requirements with 33 scenarios for a single capability
- **Design quality**: Every decision needs a rationale AND alternatives considered with reasons for rejection. Risks need concrete mitigations, not vague "we'll deal with it later"
- **Task quality**: Tasks should be granular (one concern per task), ordered by dependency, and verifiable
- **Artifact coherence**: Each artifact builds on the previous — proposal capabilities map to spec files, design decisions map to code patterns, spec scenarios map to implementation behaviors
- **Quality cascades**: The depth of your specs directly determines the depth of your implementation. 33 scenarios → 33 covered cases

## Change Created

- **Name**: `add-card-model`
- **Schema**: `spec-driven`
- **Artifacts**: 4/4 (proposal, design, specs, tasks)
- **Spec Requirements**: 13 with 33 scenarios
- **Design Decisions**: 5 with alternatives and trade-offs
- **Tasks**: 23 across 5 groups, all completed
- **Result**: Card model with TypeScript interface (12 properties), enums (status/priority), in-memory repository (CRUD + filtering + sorting), DI for board validation
