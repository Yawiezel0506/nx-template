---
name: audit-docs
description: Systematically check all documentation files to ensure they're up to date with the codebase
disable-model-invocation: true
---

# Audit Docs

Systematically check all documentation files to ensure they're up to date with the codebase.

## Instructions

When the user requests `/audit-docs` or "audit documentation", follow these steps:

1. **Find all documentation files**:
   - Use the Glob tool (or glob_file_search) to find ALL `.md` files in repository (includes `.cursor/skills/`)
   - Use the Glob tool to find ALL `.mdc` files in `.cursor/rules/`
   - Use the Glob tool to find ALL `.sh` files in `scripts/`

2. **For each file found**:
   - Read the file to understand its purpose
   - Check if it references:
     - File paths that exist
     - Libraries/projects that exist
     - Commands that work
     - Configurations that match current setup
     - Code examples that are valid
   - Verify:
     - Paths are correct
     - Names match actual code
     - Commands work with current setup
     - Examples are accurate

3. **Report findings**:
   - List files checked
   - List files that are up to date
   - List files needing updates (with specific issues)
   - Provide actionable checklist

## Output Format

```
# Documentation Audit Results

## Files Checked
- Total: X files
- MD files: Y
- MDC files: Z
- SH files: W

## Status
- ✅ Up to date: [list]
- ⚠️ Needs review: [list with issues]
- ❌ Needs updates: [list with specific problems]

## Issues Found
[Detailed list of issues per file]
```

## Example Usage

User: `/audit-docs`

You should:

1. Find all MD/MDC/SH files
2. Systematically check each file
3. Verify references and examples
4. Report findings with actionable items
