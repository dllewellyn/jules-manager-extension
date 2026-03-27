---
title: API Tools Reference
description: Reference for the MCP tools provided by the Jules Manager Extension.
---

The Jules Manager Extension provides several MCP tools to interact with Jules sessions.

## Session Management

### `jm_list_sessions`
Lists the recent Jules sessions for the authenticated user.
- **Parameters**: `pageSize` (optional)

### `jm_get_session`
Retrieves detailed information about a specific Jules session.
- **Parameters**: `sessionId` (required)

### `jm_approve_plan`
Approves the current implementation plan for a Jules session.
- **Parameters**: `sessionId` (required)

## Activity & Communication

### `jm_get_activities`
Retrieves the chat history and activity log for a session.
- **Parameters**: `sessionId` (required), `pageSize` (optional)

### `jm_send_message`
Sends a message to a Jules agent in a specific session.
- **Parameters**: `sessionId` (required), `message` (required)

### `jm_ensure_pr`
Checks if a session is completed and has no PR, and requests the agent to create one if needed.
- **Parameters**: `sessionId` (required)
