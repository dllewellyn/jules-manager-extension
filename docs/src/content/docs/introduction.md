---
title: Introduction
description: Overview of the Jules Manager Extension.
---

The Jules Manager Extension is a repository orchestrator designed to manage multiple Jules coding agents. Its primary goal is to ensure that automated coding tasks proceed smoothly by unblocking agents, reviewing plans, and ensuring task closure.

## Why Jules Manager?

When working with multiple autonomous agents like Jules, coordination becomes essential. The Jules Manager Extension provides a centralized way to:

- **Unblock Agents**: Quickly understand why an agent is waiting for feedback and provide the necessary direction.
- **Review & Approve**: Monitor implementation plans and approve them to move from planning to execution.
- **Ensure Closure & PR Review**: Automatically trigger Pull Request creation once a task is marked as completed, and seamlessly integrate LLM-evaluated PR comments back into the agent's workflow.
- **Balance Workload**: Coordinate multiple agents to prevent them from overlapping on the same files or directories.

## How it Works

The extension operates as an MCP (Model Context Protocol) server. It integrates with your favorite AI coding environment (like Gemini CLI) to provide specialized tools for managing Jules sessions.

It leverages a `generalist` sub-agent architecture to handle the detailed interactions with individual Jules sessions, keeping your main conversation history clean and efficient.
