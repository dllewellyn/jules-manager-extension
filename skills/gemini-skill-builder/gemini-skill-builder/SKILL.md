---
name: gemini-skill-builder
description: "Guidance for creating agent skills and writing extensions for Gemini CLI. Use when the user wants to build specialized capabilities, automate workflows, or expand the agent's functionality."
---

# Gemini Skill Builder

## Overview

This skill provides the documentation and procedural guidance required to create Agent Skills and Gemini CLI extensions. It transforms Gemini CLI into an expert on its own extensibility platform.

## Reference Material

Before building, consult the following documentation in the `references/` directory:

- [overview.md](references/overview.md) - High-level benefits and discovery tiers.
- [creating-skills.md](references/creating-skills.md) - Folder structure and `SKILL.md` requirements.
- [getting-started.md](references/getting-started.md) - Step-by-step tutorial for creating a skill.
- [writing-extensions.md](references/writing-extensions.md) - How to bundle skills within extensions.

## Core Workflow for Skills

1. **Plan**: Define the expertise, scripts, or assets needed.
2. **Initialize**: Use `skill-creator` or manually create a directory with `SKILL.md`.
3. **Configure**: Write YAML frontmatter with a concise name and trigger-focused description.
4. **Implement**: Add instructions to the Markdown body and logic to `scripts/`.
5. **Verify**: Run `/skills list` and test triggers.

## Guidelines

- **Conciseness**: Keep descriptions single-line and trigger-focused.
- **Progressive Disclosure**: Put detailed logic in `references/` or `scripts/` to save tokens.
- **Discovery**: Remember workspace skills (`.gemini/skills`) have highest precedence.
