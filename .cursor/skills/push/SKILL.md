---
name: push
description: Push current branch changes to remote repository
disable-model-invocation: true
---

# Push

Push current branch changes to remote repository.

## Instructions

When the user requests `/push` or "push changes", follow these steps:

1. **Check current branch**:

   ```bash
   git branch --show-current
   ```

2. **Check if branch exists on remote**:

   ```bash
   git ls-remote --heads origin <branch-name>
   ```

3. **Push to remote**:
   - If branch doesn't exist on remote:
     ```bash
     git push -u origin <branch-name>
     ```
   - If branch already exists:
     ```bash
     git push origin <branch-name>
     ```

4. **Confirm push**:
   - Show branch name pushed
   - Show commit count pushed (if any)
   - Confirm remote tracking set (if first push)

## Example Usage

User: `/push`

You should:

1. Check branch: `git branch --show-current`
2. Check remote: `git ls-remote --heads origin <branch-name>`
3. Push: `git push -u origin <branch-name>` (or `git push origin <branch-name>`)
4. Confirm: "Pushed branch <branch-name> to origin"
