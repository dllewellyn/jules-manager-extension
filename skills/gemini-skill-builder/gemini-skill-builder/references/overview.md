# Agent Skills Overview

Agent Skills allow you to extend Gemini CLI with specialized expertise, procedural workflows, and task-specific resources. Based on the [Agent Skills](https://agentskills.io) open standard, a “skill” is a self-contained directory that packages instructions and assets into a discoverable capability.

## Key Benefits

* **Shared Expertise:** Package complex workflows into a folder that anyone can use.
* **Repeatable Workflows:** Ensure complex multi-step tasks are performed consistently.
* **Resource Bundling:** Include scripts, templates, or example data alongside instructions.
* **Progressive Disclosure:** Only skill metadata is loaded initially; detailed instructions are only loaded when activated.

## Skill Discovery Tiers

Gemini CLI discovers skills from three primary locations:

1. **Workspace Skills**: Located in `.gemini/skills/` or the `.agents/skills/` alias.
2. **User Skills**: Located in `~/.gemini/skills/` or the `~/.agents/skills/` alias.
3. **Extension Skills**: Skills bundled within installed extensions.

**Precedence:** Workspace > User > Extension.

## Managing Skills

### From the Terminal

```bash
# List all discovered skills
gemini skills list

# Link agent skills from a local directory via symlink
gemini skills link /path/to/my-skills-repo --scope workspace

# Install a skill from a Git repository, local directory, or zipped skill file (.skill)
gemini skills install /path/to/local/my-expertise.skill --scope workspace

# Uninstall a skill by name
gemini skills uninstall my-expertise --scope workspace
```

### In an Interactive Session

* `/skills list`: Shows all discovered skills.
* `/skills reload`: Refreshes the list of discovered skills.
* `/skills enable <name>` / `/skills disable <name>`.

## How it Works

1. **Discovery**: Gemini CLI scans discovery tiers at start.
2. **Activation**: Gemini calls `activate_skill` when a task matches a skill's description.
3. **Consent**: User confirms activation.
4. **Injection**: `SKILL.md` body and resources are loaded into context.
