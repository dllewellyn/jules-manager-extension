---
title: Ensuring Closure
description: Automatically trigger Pull Request creation.
---

A common bottleneck in automated coding workflows is the final step: creating the Pull Request. The Jules Manager Extension ensures that completed tasks don't linger without a PR.

## Automated PR Creation

1. **Check Completion**: The extension monitors sessions for the `COMPLETED` status.
2. **Identify Missing PRs**: It checks if a session has finished but hasn't yet generated a Pull Request URL.
3. **Trigger PR**: For such sessions, it uses the `jm_ensure_pr` tool to request the agent to finalize the task and create the PR.
4. **Confirmation**: Once the PR is created, the session is officially considered closed.

## Why it's Important

Automating this step reduces the cognitive load on developers, who can then focus on reviewing the code in the PR rather than managing the agent's final steps.
