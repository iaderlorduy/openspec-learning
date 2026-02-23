# Lesson 3: The OPSX Workflow — Your First Change

**Date completed:** 2026-02-23

## Key Concepts Learned

- **Full OPSX workflow cycle**: `/opsx:new` → `/opsx:continue` → `/opsx:ff` → `/opsx:apply` → `/opsx:verify` → `/opsx:archive`
- **Artifact flow**: proposal → specs → design → tasks — each building on the previous
- **Proposal**: Defines the "why" and scope of a change, identifies capabilities
- **Specs**: Formalize requirements with SHALL/MUST language and WHEN/THEN scenarios
- **Design**: Documents technical decisions with rationale and alternatives considered
- **Tasks**: Implementation checklist derived from specs and design
- **Fast-forward (`/opsx:ff`)**: Generates remaining artifacts in one pass when context is clear
- **Archive**: Preserves the complete change history for future reference

## Change Created

- **Name**: `add-board-model`
- **Schema**: `spec-driven` (proposal → design → specs → tasks)
- **Artifacts**: 4/4 complete
- **Tasks**: 12/12 implemented
- **Result**: Board model with TypeScript interface, in-memory repository (CRUD), validation, UUID generation
