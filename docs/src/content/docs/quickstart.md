---
title: Quickstart
description: Get up and running with the Jules Manager Extension.
---

Follow these steps to set up the Jules Manager Extension in your environment.

## Prerequisites

- Node.js installed.
- Gemini CLI or another compatible MCP client.
- A GitHub account and access to Jules.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dllewellyn/jules-manager-extension.git
   cd jules-manager-extension
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project (if necessary):
   ```bash
   npm run build
   ```

## Configuration

Add the extension to your Gemini CLI configuration (`gemini-extension.json` or equivalent):

```json
{
  "name": "jules-manager",
  "command": "node",
  "args": ["/path/to/jules-manager-extension/index.js"]
}
```

## Basic Usage

Once installed, you can use the following slash command to manage your sessions:

- `/jules-manager local`: Targets the Jules sessions associated with your current repository.
- `/jules-manager All`: Scans all your recent Jules sessions and performs automated "fix up" tasks.

## Troubleshooting

If you encounter issues, check the `firebase-debug.log` for detailed error messages related to Jules API interactions.
