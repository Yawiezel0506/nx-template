# Scripts

Utility scripts for development and CI/CD operations.

## Overview

This folder contains shell scripts organized by purpose: development scripts for local development workflows and CI/CD scripts for building and packaging applications.

## Structure

```
scripts/
├── development/          # Development workflow scripts
│   ├── ci-basic.sh     # Basic CI checks (format, type check, lint fix)
│   ├── ci-all.sh       # Full CI checks (format, type check, lint, build, test)
│   └── delete-local-branches.sh  # Git branch cleanup utility
└── cicd/               # CI/CD build and packaging scripts
    ├── ensure-ecr-existence.sh         # Ensure ECR repositories exist via Terraform
    ├── build-and-push-shopping-cart.sh    # Build and push shopping-cart Docker image
    ├── build-and-push-product-order.sh    # Build and push product-order Docker image
    ├── build-and-push-central.sh          # Build and push central Docker image
    └── package-lambdas.sh                 # Package Lambda functions
```

## Development Scripts

### ci-basic.sh

Runs basic CI checks without building or testing:

**Usage:**

```bash
./scripts/development/ci-basic.sh
```

**Checks:**

- Refreshes NX graph
- Formats all code with Prettier
- TypeScript type checking
- Formats Terraform files
- Lint fixes (auto-fix)

**Use Case:** Quick validation before committing code

### ci-all.sh

Runs full CI checks including builds and tests:

**Usage:**

```bash
./scripts/development/ci-all.sh
```

**Checks:**

- Refreshes NX graph
- Formats all code with Prettier
- TypeScript type checking
- Formats Terraform files
- Lint fixes (auto-fix)
- Builds all projects
- Runs all tests

**Use Case:** Complete validation before pushing code

### delete-local-branches.sh

Deletes local Git branches (except protected branches):

**Usage:**

```bash
# Delete all non-protected branches
./scripts/development/delete-local-branches.sh

# Delete only merged branches
./scripts/development/delete-local-branches.sh --merged
```

**Options:**

- `--merged` or `-m`: Only delete branches that have been merged
- `--help` or `-h`: Show help message

**Protected Branches:** `main`, `release`, `develop`

**Use Case:** Clean up local branches after merging or deleting remote branches

## CI/CD Scripts

### build-and-push-shopping-cart.sh

Builds and pushes shopping-cart Docker image to ECR:

**Usage:**

```bash
./scripts/cicd/build-and-push-shopping-cart.sh
```

**Steps:**

1. Builds shopping-cart application with NX
2. Authenticates with AWS ECR
3. Builds Docker image
4. Tags image with `shopping-cart` and `latest`
5. Pushes image to ECR repository

**Requirements:**

- AWS CLI configured
- Docker installed and running
- ECR repository exists (`commerce-v3-shopping-cart`) - Created by Terraform

### build-and-push-product-order.sh

Builds and pushes product-order Docker image to ECR:

**Usage:**

```bash
./scripts/cicd/build-and-push-product-order.sh
```

**Steps:**

1. Builds product-order application with NX
2. Authenticates with AWS ECR
3. Builds Docker image
4. Tags image with `product-order` and `latest`
5. Pushes image to ECR repository

**Requirements:**

- AWS CLI configured
- Docker installed and running
- ECR repository exists (`commerce-v3-product-order`) - Created by Terraform

### build-and-push-central.sh

Builds and pushes central Docker image to ECR:

**Usage:**

```bash
./scripts/cicd/build-and-push-central.sh
```

**Steps:**

1. Builds central application with NX
2. Authenticates with AWS ECR
3. Builds Docker image
4. Tags image with `central` and `latest`
5. Pushes image to ECR repository

**Requirements:**

- AWS CLI configured
- Docker installed and running
- ECR repository exists (`commerce-v3-central`) - Created by Terraform

### ensure-ecr-repositories.sh

Ensures ECR repositories exist via Terraform before building Docker images:

**Usage:**

```bash
ENV=dev ./scripts/cicd/ensure-ecr-repositories.sh
```

**Steps:**

1. Maps `ENV` variable to Terraform environment directory (`dev` → `dbs-dev`, `ppe` → `ppe`, `prod` → `prod`)
2. Installs Terraform if not available
3. Initializes Terraform in the environment directory
4. Applies Terraform with `--target` flags for ECR repositories only:
   - `module.commerce.aws_ecr_repository.commerce_v3_shopping_cart`
   - `module.commerce.aws_ecr_repository.commerce_v3_product_order`
   - `module.commerce.aws_ecr_repository.commerce_v3_central`

**Requirements:**

- `ENV` environment variable set (`dev`, `ppe`, or `prod`)
- AWS credentials configured
- Terraform backend access (S3 state bucket)

**Use Case:** Called automatically in `buildspec.yml` before building and pushing Docker images to ensure ECR repositories exist

### package-lambdas.sh

Packages Lambda functions and creates Lambda layer:

**Usage:**

```bash
# Package specific Lambda functions
./scripts/cicd/package-lambdas.sh metrics-processor business-processor

# Skip Lambda layer creation if layer zip already exists
./scripts/cicd/package-lambdas.sh --skip-layer metrics-processor
```

**Options:**

- `--skip-layer`: Skip Lambda layer creation if `lambda-layer.zip` already exists
- App names: One or more Lambda app names (e.g., `metrics-processor`, `business-processor`)

**Steps:**

1. Builds each Lambda application with NX
2. Creates ZIP packages for each Lambda
3. Creates Lambda layer with shared dependencies (unless `--skip-layer` is used)
4. Outputs ZIP files in workspace root

**Output:**

- `metrics-processor.zip` - Metrics processor Lambda package
- `business-processor.zip` - Business processor Lambda package
- `lambda-layer.zip` - Shared Lambda layer package

**Requirements:**

- NX workspace configured
- `bestzip` package available (installed automatically if missing)

## Prerequisites

### Development Scripts

- **Node.js** 22.x
- **npm** or **yarn**
- **NX** CLI (via `npx nx`)
- **Terraform** (for Terraform formatting)
- **Git** (for branch deletion script)

### CI/CD Scripts

- **AWS CLI** configured with appropriate credentials
- **Docker** installed and running
- **Node.js** 22.x
- **NX** CLI (via `npx nx`)
- **ECR repositories** created by Terraform (`commerce-v3-{service}`)

## Permissions

### Development Scripts

- Read/write access to workspace files
- Git repository access

### CI/CD Scripts

- AWS ECR push permissions
- Docker daemon access
- Workspace read/write access

## Examples

### Run Basic CI Checks

```bash
./scripts/development/ci-basic.sh
```

### Run Full CI Checks

```bash
./scripts/development/ci-all.sh
```

### Clean Up Merged Branches

```bash
./scripts/development/delete-local-branches.sh --merged
```

### Build and Push Shopping Cart Image

```bash
./scripts/cicd/build-and-push-shopping-cart.sh
```

### Package Lambda Functions

```bash
./scripts/cicd/package-lambdas.sh metrics-processor business-processor
```

## Notes

- All scripts use `set -e` to exit on error
- Scripts include colored output for better readability
- CI/CD scripts require AWS credentials to be configured
- Docker images are tagged with both service name and `latest`
- Lambda packaging creates separate ZIP files for each function
- Lambda layer is created once and reused across Lambda functions
