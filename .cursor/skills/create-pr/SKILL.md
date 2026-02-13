---
name: create-pr
description: Create a pull request from current branch to develop branch
disable-model-invocation: true
---

# Create PR

Create a pull request from current branch to `develop` branch.

## Instructions

When the user requests `/create-pr` or "create pr", follow these steps:

1. **Check current branch**:

   ```bash
   git branch --show-current
   ```

   - Ensure not on `develop` or `main`
   - Confirm user is on a feature branch

2. **Check if branch exists on remote**:

   ```bash
   git ls-remote --heads origin <branch-name>
   ```

   - If branch doesn't exist, prompt user to push first
   - If branch exists, continue

3. **Generate PR URL**:
   - Extract repository owner and name from `git remote get-url origin`
   - Format: `https://github.com/{owner}/{repo}/compare/develop...{branch-name}`
   - Example: `https://github.com/Amdocs-connectX/commerce/compare/develop...feat/my-feature`

4. **Open PR URL** (if possible):
   - Try to open URL in browser (platform-specific command)
   - On Windows: `start <url>`
   - On macOS: `open <url>`
   - On Linux: `xdg-open <url>`
   - If opening fails, display the URL for manual access

5. **Confirm PR creation**:
   - Show branch name
   - Show PR URL
   - Confirm URL opened or provide instructions

## Example Usage

User: `/create-pr`

You should:

1. Check branch: `git branch --show-current` → `feat/my-feature`
2. Check remote: `git ls-remote --heads origin feat/my-feature` → exists
3. Generate URL: `https://github.com/Amdocs-connectX/commerce/compare/develop...feat/my-feature`
4. Open: `start https://github.com/Amdocs-connectX/commerce/compare/develop...feat/my-feature`
5. Confirm: "Opening PR: feat/my-feature → develop"

## Notes

- If branch doesn't exist on remote, prompt user to run `/push` first
- If on `develop` or `main`, warn user and don't create PR
- PR URL uses GitHub's compare view which auto-fills the PR form
