---
name: read-the-repo
description: Read and summarize the repository by going through all documentation files
disable-model-invocation: true
---

# Read the Repo

Read documentation files and return a structured overview using a **fixed output format**. The format is defined by the repository's design (sections, heading levels, bold labels, bullets) and does not change with content—only the filled-in text comes from the docs.

## Instructions

1. **Find documentation files**
   - Use the Glob tool to find `.md` files (root, `docs/`, `apps/*/`, `libs/*/`, `cicd/`, `scripts/`, `.cursor/skills/`).
   - Do not read `.cursor/skills/` content for the overview; focus on repo docs.

2. **Read in order**
   - `README.md` (root)
   - `docs/architecture.md` (if exists)
   - Other `docs/` files as needed (e.g. TMF overview only if relevant)
   - Key READMEs: `cicd/README.md`, `scripts/README.md` if they exist

3. **Fill the fixed output format**
   - Use **exactly** the section order and structure below.
   - Fill each part from the documentation you read; do not add, remove, or rename sections.
   - Keep style consistent: **Label**: for key-value, bullet lists for multiple items, code block only for the tree.

## Output Format (mandatory structure)

Return the analysis in this exact structure. Copy the skeleton and fill in from the docs.

```markdown
# Repository Overview

## Overview

[1–3 sentences from README or architecture.md describing what the repo is and its main purpose.]

## Project Structure

[One fenced code block: top-level directory tree with # comments for each folder. Include only: apps/, libs/, cicd/, scripts/, docs/ (if present). One line per top-level folder, e.g. `├── apps/ # Applications (microservices / Lambdas)`.]

## Applications

[For each application documented: use ### Application Name, then **Port**: (or **Type**: Lambda), **Purpose**: one line, **Endpoints**: or **Role**: as bullets. Fill from docs; if none, write "No applications documented."]

## Shared Libraries

[Bullet list only. Each item: **@commerce/name** - one-line description. Fill from README, CHANGELOG, or architecture. If none, write "None documented."]

## Infrastructure

[Bullet list: **Category** - brief detail (e.g. Terraform, CI/CD, AWS services, environments). Fill from docs. If none, write "None documented."]

## Documentation

[Bullet list: **Title** - path or link and what it covers. Include at least: Architecture, TMF specs location, CI/CD, Scripts. Fill from README/architecture.]

## Technology Stack

[Bullet list: **Category** - value (e.g. Framework, Monorepo, Language, Database, Cloud). Fill from README if present; otherwise "See README." or omit.]
```

## Format rules (do not deviate)

- **Section order**: Overview → Project Structure → Applications → Shared Libraries → Infrastructure → Documentation → Technology Stack. No extra sections, no reordering.
- **Heading levels**: One `#` for title, two `##` for main sections, three `###` only under Applications for each app name.
- **Style**: Use **Bold**: for labels. Use `-` bullets for lists. Use a single fenced code block only under Project Structure.
- **Content source**: All filled text must come from the documentation you read; do not invent names or descriptions.
- **Length**: Keep each section concise. One line per library, one line per infra item, short sentences in Overview.

## Example trigger

User: `/read-the-repo` or "read the repo"

You should: find MD files → read README and architecture (and key READMEs) → return the overview in the exact format above, filled from the docs.
