# Writing Gemini CLI Extensions

Gemini CLI extensions let you expand capabilities by adding custom tools, commands, and context.

## Extension features

| Feature | When to use it |
| --- | --- |
| **MCP server** | To let the model *do* new things (fetch data, control apps). |
| **Custom commands** | Shortcut (e.g., `/my-cmd`) for repetitive prompts. |
| **Context file (`GEMINI.md`)** | Persistent workspace-wide instructions. |
| **Agent skills** | Specialized instructions activated only when needed. |
| **Hooks** | Intercept/customize CLI behavior at lifecycle events. |

## Adding an Agent Skill to an Extension

1. Create a `skills` directory and a subdirectory for your skill in your extension root.
2. Create a `skills/<skill-name>/SKILL.md` file.
3. Gemini CLI automatically discovers skills bundled with your extension.

## released your extension
Share via Git repository or GitHub Releases.
