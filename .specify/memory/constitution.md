<!-- Sync Impact Report:
Version change: None -> 0.1.0
Modified principles: All (newly defined)
Added sections: Project Context & Technology, Development Directives, Governance amendment procedure.
Removed sections: None
Templates requiring updates:
- .specify/templates/plan-template.md: ⚠ pending
- .specify/templates/spec-template.md: ⚠ pending
- .specify/templates/tasks-template.md: ⚠ pending
- .specify/templates/commands/sp.adr.toml: ⚠ pending
- .specify/templates/commands/sp.analyze.toml: ⚠ pending
- .specify/templates/commands/sp.checklist.toml: ⚠ pending
- .specify/templates/commands/sp.clarify.toml: ⚠ pending
- .specify/templates/commands/sp.constitution.toml: ⚠ pending
- .specify/templates/commands/sp.git.commit_pr.toml: ⚠ pending
- .specify/templates/commands/sp.implement.toml: ⚠ pending
- .specify/templates/commands/sp.phr.toml: ⚠ pending
- .specify/templates/commands/sp.plan.toml: ⚠ pending
- .specify/templates/commands/sp.reverse-engineer.toml: ⚠ pending
- .specify/templates/commands/sp.specify.toml: ⚠ pending
- .specify/templates/commands/sp.tasks.toml: ⚠ pending
- .specify/templates/commands/sp.taskstoissues.toml: ⚠ pending
Follow-up TODOs: Manual review of linked templates for alignment with new principles.
-->
# Hackathon II Phase 2 — Multi-user Todo Web App Constitution

## Core Principles

### Spec-Driven Development
Zero implementation without a formalized specification (located in /specs and conforming to Spec-Kit format).

### User Identity & Isolation
JSON Web Tokens (JWT) are the sole source of user identity. The backend MUST ignore any client-provided user_id and strictly scope all data and operations to the authenticated user's context.

### Mandatory Authentication
All Application Programming Interfaces (APIs) MUST enforce mandatory authentication.

### Loose Coupling
Frontend and backend components MUST remain loosely coupled, communicating primarily via well-defined API contracts.

### Secret Management
All sensitive information and secrets MUST be managed exclusively through environment variables.

### Code Maintainability & Readability
Code MUST be written to be beginner-friendly, highly readable, and easily maintainable.

### Non-Negotiable Security & Isolation
Security and user isolation are paramount and non-negotiable considerations in all aspects of development.

## Project Context & Technology

**Project Phases:**
*   P1: Console application (completed)
*   P2: Multi-user Todo Web App (current phase)
*   P3: AI chatbot integration (future phase)

**Technology Stack:** Next.js 16+ (App Router, TS, Tailwind) | FastAPI | SQLModel | Neon PG | Better Auth (JWT) | Spec-Kit Plus monorepo.

**Repository Structure:**
*   `/specs`: All feature specifications
*   `/frontend`: Frontend application code
*   `/backend`: Backend API code
*   `CLAUDE.md`: Governance documentation for root/subfolder levels

**Dedicated Agents:**
*   Spec Writer: Defines 'what' needs to be built.
*   Architecture Planner: Defines 'how' to build it.
*   Database Engineer: Manages database schema.
*   Backend: Implements API logic.
*   Frontend: Implements User Interface.
*   Tester: Ensures validation and quality.

## Development Directives

Emphasis on "no typos, no fluff, security-first, spec-driven" development practices.

## Governance

This Constitution supersedes all other project practices. Amendments require documented justification, explicit approval, and a clear migration plan.
All pull requests and code reviews MUST verify compliance with these principles.
Any deviations or complexities MUST be thoroughly justified and documented.
Runtime development guidance can be found in project-specific documentation (e.g., README.md, agent-specific guidance files).
**Constitution Versioning Policy**: Follows Semantic Versioning rules (MAJOR.MINOR.PATCH) based on impact to governance or principles. See Version section for details.

**Version**: 0.1.0 | **Ratified**: 2026-02-08 | **Last Amended**: 2026-02-08