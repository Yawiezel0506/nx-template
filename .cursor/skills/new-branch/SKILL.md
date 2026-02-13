---
name: new-branch
description: Create a new Git branch based on the context of current changes
disable-model-invocation: true
---

# New Branch

Create a new Git branch based on the context of current changes.

## Instructions

When the user requests `/new-branch` or "create branch", follow these steps:

1. **Analyze current changes**:
   - Check `git status` to see modified/added files
   - Review recent conversation to understand what was changed
   - Identify the main purpose/feature of the changes

2. **Generate branch name**:
   - Use format: `feat/`, `fix/`, `refactor/`, `chore/`, or `docs/` prefix
   - Follow with kebab-case description (e.g., `feat/metrics-decorator`, `fix/lambda-webpack-config`)
   - Keep it concise (2-4 words max)
   - Examples:
     - Metrics decorator changes → `feat/metrics-decorator`
     - Lambda webpack fix → `fix/lambda-webpack-config`
     - Terraform metrics config → `feat/terraform-metrics-config`

3. **Create and checkout branch**:

   ```bash
   git checkout -b <branch-name>
   ```

4. **Confirm branch creation**:
   - Show the branch name created
   - Confirm user is now on the new branch

## Example Usage

User: `/new-branch`

You should:

1. Check git status and analyze changes
2. Generate appropriate branch name (e.g., `feat/metrics-decorator`)
3. Run: `git checkout -b feat/metrics-decorator`
4. Confirm: "Created and switched to branch: feat/metrics-decorator"
