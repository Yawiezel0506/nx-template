---
name: generate-lib
description: Generate a new shared library in the monorepo
disable-model-invocation: true
---

# Generate Library

Generate a new shared library in the monorepo.

## Instructions

When the user requests `/generate-lib` or "generate library", follow these steps:

1. **Ask for library name**:
   - Prompt user for the library name (e.g., `my-new-lib`)
   - Validate name follows naming conventions (lowercase, hyphens)

2. **Ask for library type**:
   - Prompt: "Is this a NestJS library? (y/n)"
   - If yes: Use `@nx/nest:library`
   - If no: Use `@nx/js:library`

3. **Generate library**:

   **For NestJS library:**

   ```bash
   nx g @nx/nest:library libs/<library-name> \
     --unitTestRunner=jest \
     --linter=eslint
   ```

   **For plain TypeScript library:**

   ```bash
   nx g @nx/js:library libs/<library-name> \
     --bundler=none \
     --unitTestRunner=jest \
     --linter=eslint
   ```

4. **Apply configuration standards**:
   - Update `tsconfig.json`: Remove compilerOptions (inherit from base)
   - Verify `tsconfig.lib.json` uses NX defaults
   - **DO NOT modify `project.json`** - NX generators create it correctly
   - Verify path alias added to `tsconfig.base.json` (NX usually does this automatically)
   - See `.cursor/rules/nx-configuration-standards.mdc` for details

5. **Create README.md**:
   - Create `libs/<library-name>/README.md` following the format of existing library READMEs
   - Include: Overview, Features, Usage, API, Dependencies
   - Reference existing library READMEs (e.g., `libs/auth/README.md`) for format

6. **Verify setup**:
   - Run `nx build <library-name>` to verify build works
   - Run `nx lint <library-name> --fix` to check linting
   - Run `nx test <library-name>` to verify tests work

## Example Usage

User: `/generate-lib`

You should:

1. Ask: "What should the library be named?"
2. User: "my-new-lib"
3. Ask: "Is this a NestJS library? (y/n)"
4. User: "n"
5. Run generation command
6. Apply configuration standards
7. Create README.md
8. Verify build, lint, and test

## Key Points

- Libraries are shared code used across apps
- Path aliases use `@commerce/*` pattern
- Export from `src/index.ts` (barrel exports)
- **DO NOT modify `project.json`** for libraries - NX creates it correctly
- NestJS libraries can use NestJS decorators and DI
- Plain TypeScript libraries are framework-agnostic

## Reference

- See `.cursor/rules/nx-monorepo-rules.mdc` for library creation details
- See `.cursor/rules/nx-configuration-standards.mdc` for configuration requirements
- See `libs/auth/` and `libs/dtos/` for reference implementations
