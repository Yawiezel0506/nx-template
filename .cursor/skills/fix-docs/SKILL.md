---
name: fix-docs
description: Update documentation files based on changes made in the current conversation
disable-model-invocation: true
---

# Fix Docs

Update documentation files based on changes made in the current conversation.

## Instructions

When the user requests `/fix-docs` or "fix documentation", follow these steps:

1. **Identify changes from conversation**:
   - Review current conversation to identify what changed
   - Note: code changes, file moves, renames, new files, deleted files, configuration changes

2. **Find all MD/MDC/SH files**:
   - Use the Glob tool (or glob_file_search) to find ALL `.md` files in repository (includes `.cursor/skills/`)
   - Use the Glob tool to find ALL `.mdc` files in `.cursor/rules/`
   - Use the Glob tool to find ALL `.sh` files in `scripts/`

3. **Search for references**:
   - For each change identified, use `grep` to search all found files for:
     - Old file paths
     - Old names (variables, modules, resources, functions, classes)
     - Old structure references
     - Keywords related to changes

4. **Update files intelligently**:
   - Read each file that contains matches
   - Understand context and purpose
   - Update outdated references to match new structure/names
   - Update examples if APIs or patterns changed
   - Maintain consistency across all documentation

5. **Update CHANGELOG** (if major changes):
   - Add entry to CHANGELOG.md for significant changes

## Key Principle

Search → Read → Understand → Update. Never assume, always verify by reading files.

## Example Usage

User: `/fix-docs`

You should:

1. Identify what changed in conversation
2. Find all MD/MDC/SH files
3. Search for references to changed items
4. Read and update relevant files
5. Confirm updates made
