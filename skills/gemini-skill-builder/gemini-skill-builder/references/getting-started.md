# Get started with Agent Skills

## How to create a skill

### 1. Create the directory structure
```bash
mkdir -p .gemini/skills/api-auditor/scripts
```

### 2. Create the definition (`SKILL.md`)
```markdown
---
name: api-auditor
description: Expertise in auditing and testing API endpoints. Use when the user asks to "check", "test", or "audit" a URL or API.
---
# API Auditor Instructions
You act as a QA engineer specialized in API reliability. When this skill is active, you MUST:
1. **Audit**: Use the bundled `scripts/audit.js` utility.
2. **Report**: Analyze output and explain failures.
```

### 3. Add the tool logic (`scripts/audit.js`)
```javascript
const url = process.argv[2];
// ... tool implementation ...
```

## How to verify discovery
Run `/skills list` in an interactive session.

## How to use the skill
Ask a question that triggers the skill’s description. Gemini will recognize the match and call `activate_skill`.
