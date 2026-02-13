---
name: generate-nest-app
description: Generate a new NestJS application in the monorepo
disable-model-invocation: true
---

# Generate NestJS App

Generate a new NestJS application in the monorepo.

## Instructions

When the user requests `/generate-nest-app` or "generate nestjs app", follow these steps:

1. **Ask for app name**:
   - Prompt user for the application name (e.g., `shopping-cart`)
   - Validate name follows naming conventions (lowercase, hyphens)

2. **Generate NestJS application**:

   ```bash
   nx g @nx/nest:application \
     --name=<app-name> \
     --directory=apps/<app-name> \
     --e2eTestRunner=none \
     --unitTestRunner=jest \
     --linter=eslint
   ```

3. **Apply configuration standards**:
   - Update `project.json` build target to use `@nx/webpack:webpack` executor
   - Update `tsconfig.json`: Remove compilerOptions (inherit from base)
   - Update `tsconfig.app.json`: Set `outDir` to `"../../dist/out-tsc"`
   - Update `webpack.config.js`: Set output path to `'../../dist/apps/<app-name>'`
   - See `.cursor/rules/nx-configuration-standards.mdc` for details

4. **Create README.md**:
   - Create `apps/<app-name>/README.md` following the format of existing app READMEs
   - Include: Overview, Features, API Endpoints, Environment Variables, Local Development, Deployment
   - Reference existing app READMEs (e.g., `apps/shopping-cart/README.md`) for format

5. **Verify setup**:
   - Run `nx build <app-name>` to verify build works
   - Run `nx lint <app-name> --fix` to check linting
   - Run `nx test <app-name>` to verify tests work

## Example Usage

User: `/generate-nest-app`

You should:

1. Ask: "What should the app be named?"
2. User: "shopping-cart"
3. Run generation command
4. Apply configuration standards
5. Create README.md
6. Verify build, lint, and test

## Key Points

- Uses NestJS framework with dependency injection
- Follows NestJS conventions (modules, controllers, services)
- Use NestJS generators for artifacts: `nx generate @nestjs/schematics:* --project=<app-name>`
- See `.cursor/rules/nestjs-conventions.mdc` for artifact generation

## Reference

- See `.cursor/rules/nx-monorepo-rules.mdc` for NestJS app creation details
- See `.cursor/rules/nx-configuration-standards.mdc` for configuration requirements
- See `apps/shopping-cart/` and `apps/product-order/` for reference implementations
