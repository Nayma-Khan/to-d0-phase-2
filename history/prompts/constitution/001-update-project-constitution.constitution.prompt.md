---
id: 001
title: Update project constitution
stage: constitution
date: 2026-02-08
surface: agent
model: unknown
feature: none
branch: unknown
user: Hp
command: /sp.constitution *Project*: Hackathon II Phase 2 — Multi-user Todo Web App (evolved from Phase 1 console app). *Stack*: Next.js 16+ (App Router, TS, Tailwind) | FastAPI | SQLModel | Neon PG | Better Auth (JWT) | Spec-Kit Plus monorepo. *Core Rules*: 1. Zero implementation without spec (/specs, Spec-Kit format). 2. JWT = sole user identity source. Backend ignores client-provided user_id; all data strictly user-scoped. 3. Mandatory auth for all APIs. 4. Frontend/backend loosely coupled. 5. Secrets via env vars only. 6. Code: beginner-friendly, readable, maintainable. 7. Security & user isolation non-negotiable. *Phases*: P1 (done) → P2 (current) → P3 (AI chatbot, future). *Structure*: /specs (all specs) | /frontend | /backend | CLAUDE.md (governance at root/subfolder levels). *Agents*: Spec Writer (what), Arch Planner (how), DB Engineer (schema), Backend (API), Frontend (UI), Tester (validation). No typos. No fluff. Security-first. Spec-driven.
labels: ["constitution", "setup", "governance"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
- .specify/memory/constitution.md
tests:
null
---

## Prompt

/sp.constitution *Project*: Hackathon II Phase 2 — Multi-user Todo Web App (evolved from Phase 1 console app). *Stack*: Next.js 16+ (App Router, TS, Tailwind) | FastAPI | SQLModel | Neon PG | Better Auth (JWT) | Spec-Kit Plus monorepo. *Core Rules*: 1. Zero implementation without spec (/specs, Spec-Kit format). 2. JWT = sole user identity source. Backend ignores client-provided user_id; all data strictly user-scoped. 3. Mandatory auth for all APIs. 4. Frontend/backend loosely coupled. 5. Secrets via env vars only. 6. Code: beginner-friendly, readable, maintainable. 7. Security & user isolation non-negotiable. *Phases*: P1 (done) → P2 (current) → P3 (AI chatbot, future). *Structure*: /specs (all specs) | /frontend | /backend | CLAUDE.md (governance at root/subfolder levels). *Agents*: Spec Writer (what), Arch Planner (how), DB Engineer (schema), Backend (API), Frontend (UI), Tester (validation). No typos. No fluff. Security-first. Spec-driven.

## Response snapshot

The project constitution has been updated to version `0.1.0`. This version establishes the initial set of core principles, project context, and governance rules. Files flagged for manual follow-up: .specify/templates/plan-template.md, .specify/templates/spec-template.md, .specify/templates/tasks-template.md, and all command files within .specify/templates/commands/. Suggested commit message: `docs: amend constitution to v0.1.0 (initial principles, project context, and governance)`

## Outcome

- ✅ Impact: Successfully updated project constitution with new principles and governance.
- 🧪 Tests: No tests were applicable or run for this task.
- 📁 Files: 1 file updated: .specify/memory/constitution.md
- 🔁 Next prompts: User to review flagged files and proceed with feature development.
- 🧠 Reflection: Initial constitution established for the project, providing foundational principles for subsequent development stages.

## Evaluation notes (flywheel)

- Failure modes observed: Shell script for PHR creation failed due to incorrect execution command.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Improve PHR script execution reliability.
