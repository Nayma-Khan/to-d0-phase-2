# Tasks: Frontend UI/UX Architecture

**Input**: Design documents from `/specs/002-frontend-ui-auth/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic directory structure.

- [X] T001 Create the root `frontend` directory for the application.
- [X] T002 [P] Create directory structure `frontend/src/app/(auth)`.
- [X] T003 [P] Create directory structure `frontend/src/app/(app)`.
- [X] T004 [P] Create directory structure `frontend/src/components/ui`.
- [X] T005 [P] Create directory structure `frontend/src/components/feature`.
- [X] T006 [P] Create directory structure `frontend/src/context`.
- [X] T007 [P] Create directory structure `frontend/src/hooks`.
- [X] T008 [P] Create directory structure `frontend/src/lib`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core UI components and layouts that must be complete before user stories.

- [X] T009 [P] Create `Button` component in `frontend/src/components/ui/Button.tsx`.
- [X] T010 [P] Create `Input` component in `frontend/src/components/ui/Input.tsx`.
- [X] T011 [P] Create `Modal` component in `frontend/src/components/ui/Modal.tsx`.
- [X] T012 Create the root layout in `frontend/src/app/layout.tsx`.
- [X] T013 Create the main app layout with Navbar in `frontend/src/app/(app)/layout.tsx`.

---

## Phase 3: User Story 1 - User Authentication (Priority: P1) 🎯 MVP

**Goal**: Allow users to sign up, log in, and log out. Secure application pages.

**Independent Test**: A user can create an account, is redirected to the dashboard, can log out, and can log back in. Unauthorized users are redirected from `/dashboard` to `/login`.

### Implementation for User Story 1

- [X] T014 [US1] Create `AuthContext` in `frontend/src/context/AuthContext.tsx` to manage `isAuthenticated` state.
- [X] T015 [US1] Create `useAuth` hook in `frontend/src/hooks/useAuth.ts` to consume `AuthContext`.
- [X] T016 [P] [US1] Create API client functions for auth endpoints (`/api/login`, `/api/signup`, `/api/logout`, `/api/me`) in `frontend/src/lib/api.ts`.
- [X] T017 [US1] Build the `Login` page and form in `frontend/src/app/(auth)/login/page.tsx`.
- [X] T018 [US1] Build the `Signup` page and form in `frontend/src/app/(auth)/signup/page.tsx`.
- [X] T019 [US1] Implement protected routing logic (e.g., in a middleware file or the root layout of the `(app)` group) to redirect unauthenticated users.

**Checkpoint**: User Story 1 is functional. Users can authenticate and access a placeholder dashboard.

---

## Phase 4: User Story 2 - Task Management (Priority: P1)

**Goal**: Allow authenticated users to create, read, update, and delete tasks.

**Independent Test**: A logged-in user can see their tasks on the dashboard, create a new task, edit an existing one, and delete a task.

### Implementation for User Story 2

- [X] T020 [P] [US2] Create `TaskCard` component in `frontend/src/components/feature/TaskCard.tsx`.
- [X] T021 [P] [US2] Create `CreateTaskForm` component in `frontend/src/components/feature/CreateTaskForm.tsx`.
- [X] T022 [P] [US2] Create `EditTaskModal` component in `frontend/src/components/feature/EditTaskModal.tsx`.
- [X] T023 [US2] Add API client functions for task endpoints (`/api/tasks`) to `frontend/src/lib/api.ts`.
- [X] T024 [US2] Build the `Dashboard` page in `frontend/src/app/(app)/dashboard/page.tsx` to fetch and display tasks.
- [X] T025 [US2] Integrate the `CreateTaskForm` to allow users to add new tasks.
- [X] T026 [US2] Integrate the `EditTaskModal` to allow users to update tasks.
- [X] T027 [US2] Implement delete functionality on the `TaskCard` component.

**Checkpoint**: User Story 2 is functional. Authenticated users can fully manage their tasks.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and prepare for production.

- [X] T028 [P] Implement loading states (e.g., skeletons, spinners) for all API interactions.
- [X] T029 [P] Implement error states (e.g., toasts, inline messages) for all API interactions.
- [X] T030 [P] Implement empty states (e.g., "No tasks found") on the dashboard.
- [X] T031 [P] Review and add necessary `aria-` attributes to ensure form and control accessibility.
- [X] T032 [P] Perform a full review of responsive design on mobile, tablet, and desktop viewport sizes.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion.
- **User Stories (Phase 3 & 4)**: Depend on Foundational phase completion.
- **Polish (Phase 5)**: Depends on all user stories being complete.

### User Story Dependencies

- **User Story 1 (Authentication)**: No dependencies on other stories.
- **User Story 2 (Task Management)**: Depends on User Story 1 being complete, as it requires an authenticated user.

### Parallel Opportunities

- Within Phase 1, all directory creation tasks can run in parallel.
- Within Phase 2, the creation of stateless UI components can happen in parallel.
- Once the Foundational phase is complete, different developers could potentially work on US1 and US2 components in parallel, but the dependency of US2 on US1 makes a sequential approach more logical for a single developer.
- All Polish tasks can be worked on in parallel.

---

## Implementation Strategy

### MVP First (User Story 1)

1.  Complete Phase 1: Setup.
2.  Complete Phase 2: Foundational.
3.  Complete Phase 3: User Story 1.
4.  **STOP and VALIDATE**: Test that a user can sign up, log in, and is blocked from the dashboard if not logged in.

### Incremental Delivery

1.  Complete MVP (US1).
2.  Add User Story 2 (Task Management).
3.  **STOP and VALIDATE**: Test that a logged-in user can perform all task management operations.
4.  Complete Polish phase.
