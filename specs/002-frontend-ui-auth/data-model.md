# Data Model

This document outlines the data entities required for the feature, based on the feature specification. This is a frontend-centric view; the backend will be the source of truth.

## User

Represents a person with an account in the system.

-   **Type**: `Object`
-   **Fields**:
    -   `id`: `string` (UUID) - Unique identifier for the user.
    -   `email`: `string` - The user's email address, used for login.
    -   `name`: `string` (Optional) - The user's display name.

## Task

Represents a single to-do item. Each task is owned by a single user.

-   **Type**: `Object`
-   **Fields**:
    -   `id`: `string` (UUID) - Unique identifier for the task.
    -   `title`: `string` - The main description of the task.
    -   `is_completed`: `boolean` - The completion status of the task.
    -   `created_at`: `string` (ISO 8601 DateTime) - Timestamp of when the task was created.
-   **Relationships**:
    -   Belongs to one `User`.

## State Transitions

### Task State

A `Task` can be in one of two states:

1.  **Pending**: `is_completed` is `false`.
2.  **Completed**: `is_completed` is `true`.

The state can transition from `Pending` to `Completed` and vice-versa.
