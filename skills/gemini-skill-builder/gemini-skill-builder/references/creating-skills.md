# Creating Agent Skills

A skill is a directory containing a `SKILL.md` file at its root.

## Getting started: The `skill-creator` skill

The recommended way to create a new skill is to use the built-in `skill-creator` skill.

**Example prompt:**
> “create a new skill called ‘code-reviewer’”

Gemini CLI will then use the `skill-creator` to generate the skill:
1. Generate a new directory for your skill.
2. Create a `SKILL.md` file with YAML frontmatter (`name` and `description`).
3. Create standard resource directories: `scripts/`, `references/`, and `assets/`.

## Manual skill creation

1. **Create a directory** for your skill (e.g., `my-new-skill/`).
2. **Create a `SKILL.md` file** inside the new directory.

## Skill structure

### Folder structure

```
skill-name/
├── SKILL.md (required)
├── scripts/          - Executable code (Node.js/Python/Bash/etc.)
├── references/       - Documentation to be loaded as needed
└── assets/           - Files used in output (templates, icons, etc.)
```

### `SKILL.md` file

The `SKILL.md` file uses YAML frontmatter for metadata and Markdown for instructions.

* **`name`**: Unique identifier (matches directory name).
* **`description`**: What the skill does and when to use it (single-line string).
* **Body**: Instructions that guide the agent’s behavior when the skill is active.
