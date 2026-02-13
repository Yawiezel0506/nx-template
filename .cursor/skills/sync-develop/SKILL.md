---
name: sync-develop
description: Merge latest changes from develop branch into current branch, resolving conflicts
disable-model-invocation: true
---

# Sync Develop

Merge latest changes from `develop` branch into current branch, resolving conflicts and explaining what changed.

## Instructions

When the user requests `/sync-develop` or "sync with develop", follow these steps:

1. **Check current branch**:

   ```bash
   git branch --show-current
   ```

   - Ensure not on `develop` or `main`
   - Confirm user is on a feature branch

2. **Fetch latest changes**:

   ```bash
   git fetch origin develop
   ```

3. **Merge develop into current branch**:

   ```bash
   git merge origin/develop
   ```

4. **Handle conflicts** (if any):
   - If conflicts occur, analyze each conflict:
     - Show which files have conflicts
     - Explain what changed in develop vs current branch
     - For each conflict:
       - Show the conflict markers
       - Explain what the develop version changed
       - Explain what the current branch changed
       - Resolve conflicts by keeping appropriate changes
       - Stage resolved files: `git add <file>`
   - Complete merge: `git commit` (if conflicts were resolved)

5. **Summarize changes**:
   - List files changed from develop
   - Explain what was merged
   - List any conflicts resolved and how they were resolved
   - Confirm merge completion

## Example Usage

User: `/sync-develop`

You should:

1. Check current branch
2. Fetch: `git fetch origin develop`
3. Merge: `git merge origin/develop`
4. If conflicts:
   - Show conflict files
   - Explain each conflict
   - Resolve conflicts
   - Complete merge
5. Summarize: "Merged develop into current branch. Changes: [list]. Conflicts resolved: [list]"
