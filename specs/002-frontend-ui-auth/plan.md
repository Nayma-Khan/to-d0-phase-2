# Implementation Plan: Frontend UI/UX Architecture

**Branch**: `002-frontend-ui-auth` | **Date**: 2026-02-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/002-frontend-ui-auth/spec.md`

## Summary

This plan outlines the implementation strategy for a frontend-only SaaS UI for task management. The technical approach is based on a Next.js (App Router) stack, with a strong emphasis on security and user experience. The primary challenge resolved during planning was the secure storage of authentication tokens, with `HttpOnly` cookies being selected for their security benefits.

## Technical Context

**Language/Version**: TypeScript (using Next.js 14+)
**Primary Dependencies**: Next.js, React, Tailwind CSS
**Storage**: N/A (Frontend-only, state managed in memory and via API contracts)
**Testing**: Jest with React Testing Library
**Target Platform**: Modern Web Browsers
**Project Type**: Web Application (Frontend)
**Performance Goals**: 95% of user-facing actions complete in under 1.5 seconds. Lighthouse accessibility score of 90+.
**Constraints**: Frontend-only implementation. No backend code. All API interactions are based on a predefined contract.
**Scale/Scope**: A multi-user SaaS UI for personal task management.

## Constitution Check

*GATE: All principles from `.specify/memory/constitution.md` are met.*

- ✅ **Spec-Driven Development**: This plan is derived directly from a formal specification.
- ✅ **User Identity & Isolation**: Plan relies on JWTs passed in `HttpOnly` cookies, with the frontend being agnostic to the user's specific ID.
- ✅ **Mandatory Authentication**: All application routes are protected by default, with explicit public routes for auth pages.
- ✅ **Loose Coupling**: The frontend is entirely decoupled from the backend, relying only on the API contract.
- ✅ **Secret Management**: No secrets will be stored on the frontend.
- ✅ **Code Maintainability & Readability**: The proposed structure and component strategy emphasize clarity and reusability.
- ✅ **Non-Negotiable Security & Isolation**: The decision to use `HttpOnly` cookies directly supports this principle.

## Project Structure

### Documentation (this feature)

```text
specs/002-frontend-ui-auth/
├── plan.md              # This file
├── research.md          # JWT storage decision
├── data-model.md        # To be created
├── contracts/           # To be created
└── tasks.md             # To be created by /sp.tasks
```

### Source Code (repository root)

The project will use a standard Next.js App Router structure within the `/frontend` directory.

```text
frontend/
└── src/
    ├── app/
    │   ├── (auth)/             # Group for authentication routes
    │   │   ├── login/page.tsx
    │   │   └── signup/page.tsx
    │   ├── (app)/              # Group for protected app routes
    │   │   ├── dashboard/page.tsx
    │   │   ├── layout.tsx        # AppLayout
    │   │   └── ...
    │   ├── layout.tsx            # Root layout
    │   └── page.tsx              # Public home page
    ├── components/
    │   ├── ui/                 # Reusable UI elements (Button, Input, etc.)
    │   └── feature/            # Task-specific components (TaskCard, etc.)
    ├── context/
    │   └── AuthContext.tsx       # For auth state (token presence)
    ├── hooks/
    │   └── useAuth.ts          # Hook to access AuthContext
    └── lib/
        └── api.ts              # Fetcher functions for API consumption

tests/
├── components/
└── pages/
```

**Structure Decision**: A standard Next.js App Router structure is chosen for its modern features, including nested layouts and server components, which are a good fit for this project.

## 1. Routing

-   **Public Routes**: `/login`, `/signup`. These will be grouped under `(auth)` and use a simple layout.
-   **Protected Routes**: `/dashboard` and all other app-related pages. These will be grouped under `(app)`.
-   **Layout Composition**:
    -   A root layout in `app/layout.tsx` will apply to all pages.
    -   An `AuthLayout` will not be needed as the auth pages are simple.
    -   An `AppLayout` in `app/(app)/layout.tsx` will wrap all protected pages, containing the main Navbar and any other shared UI for the authenticated experience.
-   **Auth Redirects**: A middleware or a check in the root of the `(app)` group will verify authentication. Unauthenticated users trying to access protected routes will be redirected to `/login`. Authenticated users trying to access `/login` or `/signup` will be redirected to `/dashboard`.

## 2. State Management

-   **Auth State**: A simple `AuthContext` will be used. It will not store the token itself (as it's in an `HttpOnly` cookie) but will hold a boolean `isAuthenticated` flag and user information (if needed). This context will be populated by an initial check to an API endpoint (e.g., `/api/me`) upon application load.
-   **UI States**: Component-level state (e.g., `useState`, `useReducer`) will be used to manage loading, error, empty, and success states for API interactions. For global UI state (e.g., a notification system), a separate `UIContext` could be created.

## 3. Component Strategy

-   **Reusable UI Components (`/components/ui`)**: `Button`, `Input`, `Modal`. These will be simple, un-opinionated components.
-   **Layouts**: The main layout will be the `AppLayout` as described in the routing section.
-   **Page-level Components**: Each page in the `app/` directory will be a page-level component.
-   **Task-related Components (`/components/feature`)**: `TaskCard`, `TaskRow`, `CreateTaskForm`, `EditTaskModal`.

## 4. UI/UX Execution

-   **Responsive Behavior**: Tailwind CSS will be used to ensure the application is fully responsive on mobile, tablet, and desktop screens.
-   **Accessibility**: All forms will use proper labels, `aria-` attributes, and focus management. Error messages will be clearly associated with their respective inputs.
-   **Visual Feedback**: Loading spinners or skeletons will be shown during data fetching. Success and error messages will be displayed in a consistent manner (e.g., toasts/notifications).

## 5. Auth Flow

-   **Token Storage**: The frontend will not manage the token. It will rely on the browser to send the `HttpOnly` cookie with each API request.
-   **Login/Signup/Logout**:
    -   Login/Signup forms will post credentials to the API. On success, the backend will set the `HttpOnly` cookie, and the frontend will redirect to the dashboard.
    -   Logout will call an API endpoint (e.g., `/api/logout`) that clears the cookie, and the frontend will redirect to `/login`.
-   **Invalid/Expired Token**: If an API request returns a `401 Unauthorized` status, the `AuthContext` will be updated, and the user will be programmatically redirected to the `/login` page.

## 6. API Consumption (Frontend Only)

-   **Contract Usage**: A typed API client or fetcher functions will be created in `/lib/api.ts` based on the OpenAPI contract. This will provide type safety for requests and responses.
-   **Error Handling**: A centralized error handling mechanism in the API client will handle common error codes (e.g., 401, 403, 500) and translate them into user-friendly UI states.
-   **Network Failure**: `try...catch` blocks around fetch calls will handle network failures, setting the appropriate error state in the UI.

## 7. Edge Cases

-   **Empty Tasks**: The dashboard will display a "No tasks yet" message with a clear call-to-action to create a new task.
-   **Invalid Input**: Forms will have real-time validation, disabling submission until all fields are valid.
-   **Network Errors**: A global error notification system can be used to inform the user of connectivity issues.
-   **Unauthorized Access**: The routing middleware will handle this, redirecting to `/login`.

## 8. Milestones

1.  **Phase 1: Project Setup & Auth Pages**:
    *   Initialize Next.js project.
    *   Create the basic project structure.
    -   Build the reusable UI components (`Button`, `Input`).
    -   Build the Login and Signup pages and forms.
    *   **Done Criteria**: Users can view the login and signup pages.

2.  **Phase 2: Authentication & Dashboard Shell**:
    -   Implement the `AuthContext`.
    *   Implement the API calls for login, signup, logout, and user fetching.
    *   Create the protected routing mechanism.
    -   Build the `AppLayout` with the Navbar.
    *   **Done Criteria**: Users can log in, are redirected to an empty dashboard, and can log out. Protected routes are inaccessible when logged out.

3.  **Phase 3: Task Management (CRUD)**:
    *   Build the `TaskCard` and other task-related components.
    *   Implement the API calls for fetching, creating, updating, and deleting tasks.
    *   Build the dashboard page to display tasks.
    *   **Done Criteria**: Authenticated users can perform all CRUD operations on tasks.