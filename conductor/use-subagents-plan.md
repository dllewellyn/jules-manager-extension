# Plan: Update Jules Manager to use Sub-agents

The goal is to update the `jules-manager-extension` so that when processing multiple Jules sessions (especially with the `All` flag), it delegates each session's management to a separate `generalist` sub-agent. This improves context efficiency and allows for parallel processing of sessions.

## Changes

### 1. Update `commands/jules-manager.toml`
Modify the `prompt` to explicitly instruct the orchestrator to:
- Use `jm_list_sessions` to get the list of sessions.
- For each session requiring attention, invoke the `generalist` sub-agent with the specific `sessionId` and the "Fix Up Logic".
- Consolidate the results from all sub-agents into a final report.

### 2. Update `GEMINI.md`
Update the core responsibilities and workflow examples to reflect the sub-agent delegation pattern.

## Verification & Testing
- **Validation**: Ensure the updated prompts correctly describe the sub-agent delegation.
- **Manual Test**: Run `/jules-manager All` (after the plan is implemented and I'm out of Plan Mode) to verify that I correctly spawn sub-agents for each session.
