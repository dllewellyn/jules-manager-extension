---
title: Ensuring Closure
description: Automatically trigger Pull Request creation.
---

A common bottleneck in automated coding workflows is the final step: creating the Pull Request. The Jules Manager Extension ensures that completed tasks don't linger without a PR.

## Automated PR Creation

1. **Check Completion**: The extension monitors sessions for the `COMPLETED` status.
2. **Identify Missing PRs**: It checks if a session has finished but hasn't yet generated a Pull Request URL.
3. **Trigger PR**: For such sessions, it uses the `jm_ensure_pr` tool to request the agent to finalize the task and create the PR.

## Automated PR Review

Once a Pull Request is available, the extension performs an automated PR review step:
1. **Fetch Comments**: It utilizes the `gh` CLI (`gh pr view --json reviews,comments`) to fetch any review comments left on the Pull Request.
2. **Internal Judgment**: It applies an internal LLM to evaluate the comments, filtering out non-actionable feedback such as minor style complaints, "looks good", or nitpicks.
3. **Trigger Fixes**: Any genuinely useful and actionable comments (e.g., missed requirements, logic errors) are automatically summarized and passed back to the Jules agent via `jm_send_message` so the agent can address them.

## Why it's Important

Automating this step reduces the cognitive load on developers, who can then focus on reviewing the code in the PR rather than managing the agent's final steps.
