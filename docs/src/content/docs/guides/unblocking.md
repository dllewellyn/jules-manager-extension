---
title: Unblocking Agents
description: Automatically diagnose and resolve agent blockers.
---

The Jules Manager Extension uses automated activity monitoring to detect when a Jules session is waiting for user input. This typically occurs when an agent needs clarification or more direction before proceeding.

## How Unblocking Works

1. **Scan Activities**: The extension uses the `jm_get_activities` tool to retrieve the recent history of a session.
2. **Identify Blockers**: It analyzes the history to find the most recent "user input required" state.
3. **Automated Response**: A `generalist` sub-agent is deployed to evaluate the context and generate a helpful response via the `jm_send_message` tool.
4. **Resolution**: Once the message is sent, the Jules agent can resume its work without manual intervention.

## Providing Better Context

To ensure agents are unblocked effectively, provide clear and concise instructions during the initial task setup. The Jules Manager will then be able to relay that context when the agent gets stuck.
