---
name: commit
description: Create a Git commit based on the context of current changes
disable-model-invocation: true
---

# Commit

Create a Git commit based on the context of current changes.

## Instructions

When the user requests `/commit` or "make commit", follow these steps:

1. **Analyze current changes**:
   - Check `git status` to see staged/unstaged files
   - Review recent conversation to understand what was changed
   - Identify the main purpose/feature of the changes

2. **Stage all changes**:

   ```bash
   git add .
   ```

3. **Generate commit message**:
   - Use conventional commit format: `<type>: <description>`
   - Types: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`
   - Description: Concise, present tense, lowercase (e.g., "add metrics decorator", "fix lambda webpack config")
   - Examples:
     - `feat: add metrics decorator with type-safe operations`
     - `fix: update lambda webpack config to use commonjs2`
     - `refactor: move tenant ID extraction to utility function`
     - `chore: add terraform variables for metrics configuration`

4. **Create commit**:

   ```bash
   git commit -m "<commit-message>"
   ```

5. **Show commit summary**:
   - Display commit hash and message
   - Show files changed count

## Example Usage

User: `/commit`

You should:

1. Check git status and analyze changes
2. Stage: `git add .`
3. Generate message: `feat: add metrics decorator with type-safe operations`
4. Commit: `git commit -m "feat: add metrics decorator with type-safe operations"`
5. Confirm: "Committed: feat: add metrics decorator with type-safe operations"
