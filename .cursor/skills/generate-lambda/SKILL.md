---
name: generate-lambda
description: Generate a new AWS Lambda application in the monorepo
disable-model-invocation: true
---

# Generate Lambda

Generate a new AWS Lambda application in the monorepo.

## Instructions

When the user requests `/generate-lambda` or "generate lambda", follow these steps:

1. **Ask for Lambda name**:
   - Prompt user for the Lambda application name (e.g., `metrics-processor`)
   - Validate name follows naming conventions (lowercase, hyphens)

2. **Generate Lambda application**:

   ```bash
   nx g @nx/node:application \
     --name=<lambda-name> \
     --directory=apps/<lambda-name> \
     --bundler=webpack \
     --unitTestRunner=jest \
     --linter=eslint \
     --e2eTestRunner=none
   ```

3. **Apply configuration standards**:
   - Update `webpack.config.js`: Add `libraryTarget: 'commonjs2'` to output configuration
   - Update `tsconfig.app.json`: Ensure `outDir` is `"../../dist/out-tsc"`
   - See `.cursor/rules/nx-configuration-standards.mdc` for details

4. **Create basic Lambda structure**:
   - Create `src/main.ts` with handler export
   - Create `src/validate-env.ts` for environment variable validation
   - Add basic handler template

5. **Create README.md**:
   - Create `apps/<lambda-name>/README.md` following the format of existing app READMEs
   - Include: Overview, Features, Usage, Environment Variables, Local Development, Deployment
   - Reference existing Lambda READMEs (e.g., `apps/metrics-processor/README.md`) for format

6. **Verify setup**:
   - Run `nx build <lambda-name>` to verify build works
   - Run `nx lint <lambda-name> --fix` to check linting

## Example Usage

User: `/generate-lambda`

You should:

1. Ask: "What should the Lambda be named?"
2. User: "metrics-processor"
3. Run generation command
4. Apply configuration standards
5. Create basic structure
6. Create README.md
7. Verify build and lint

## Key Points

- Lambda apps are plain Node.js (not NestJS)
- Must use Webpack bundler with `libraryTarget: 'commonjs2'`
- Handler exported from `src/main.ts`
- Environment variables validated at module level
- Services initialized at module level (reused across invocations)

## Reference

- See `apps/metrics-processor/` and `apps/business-processor/` for reference implementations
