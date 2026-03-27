---
title: Review & Approval
description: Monitor and approve implementation plans.
---

Jules agents follow a structured workflow that includes a planning phase. Before any code is changed, the agent must provide an implementation plan for approval.

## The Approval Flow

1. **Progress Monitoring**: The extension uses `jm_get_session` to check the current status of each active session.
2. **Detect Pending Plans**: It identifies sessions that are in the `PENDING_PLAN_APPROVAL` state.
3. **Review & Approve**: The `generalist` sub-agent reviews the plan to ensure it aligns with the task's objectives and then calls the `jm_approve_plan` tool.
4. **Implementation**: Once approved, the agent automatically begins the implementation phase.

## Manual Overrides

While the Jules Manager automates this process, you can still manually review plans via the Jules console (link provided during session start).
