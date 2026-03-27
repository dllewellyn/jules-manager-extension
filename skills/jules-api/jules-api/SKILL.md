---
name: jules-api
description: "Reference and guidance for using the Jules REST API. Use when the user wants to programmatically create sessions, manage activities, or interact with Jules through code. It provides documentation for sessions, sources, activities, and data types."
---

# Jules API Skill

## Overview

This skill provides comprehensive documentation and guidance for interacting with the Jules REST API (v1alpha). Use it to automate coding tasks, build custom integrations, or programmatically manage Jules sessions.

## Reference Material

Before implementing any API calls, consult the following documentation in the `references/` directory:

- [quickstart.md](references/quickstart.md) - Getting started with your first API call.
- [overview.md](references/overview.md) - Base URL, common patterns, and error handling.
- [authentication.md](references/authentication.md) - How to use API keys (`x-goog-api-key`).
- [sessions.md](references/sessions.md) - Creating, listing, and managing sessions.
- [activities.md](references/activities.md) - Monitoring session progress and artifacts.
- [sources.md](references/sources.md) - Working with connected repositories (sources).
- [types.md](references/types.md) - Data models and enums (Session, Activity, Artifact, etc.).

## Core Workflow

### 1. Authentication
All requests require an API key passed in the `x-goog-api-key` header.
```bash
curl -H "x-goog-api-key: $JULES_API_KEY" \
https://jules.googleapis.com/v1alpha/sources
```

### 2. Finding a Source
List available sources to get the resource name (e.g., `sources/github/owner/repo`) for the repository you want Jules to work on.

### 3. Creating a Session
Use `POST /v1alpha/sessions` with a `prompt` and `sourceContext`.
- Set `requirePlanApproval: true` for manual plan review.
- Set `automationMode: "AUTO_CREATE_PR"` for automatic pull request creation.

### 4. Monitoring Progress
Poll `GET /v1alpha/sessions/{sessionId}/activities` to see what Jules is doing. Activities contain artifacts like `changeSet` (git patches) and `bashOutput`.

### 5. Interaction
- **Send Message**: Use `:sendMessage` to provide feedback or additional instructions.
- **Approve Plan**: Use `:approvePlan` if `requirePlanApproval` was set.

## Guidelines

- **Base URL**: Always use `https://jules.googleapis.com/v1alpha`.
- **Resource Names**: Follow the hierarchical format: `sessions/{sessionId}`, `sources/{sourceId}`.
- **Error Handling**: Monitor for standard HTTP status codes (400, 401, 429, 500).
- **Polling**: Use a reasonable polling interval when checking for new activities.
