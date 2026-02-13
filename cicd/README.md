# CI/CD

CI/CD infrastructure and deployment automation for Commerce services.

## Overview

This folder contains AWS CodeBuild build specifications and Terraform infrastructure code for building, deploying, and managing Commerce services across multiple environments.

## Structure

```
cicd/
├── buildspecs/          # AWS CodeBuild build specifications
│   ├── buildspec.yml   # Build and package applications
│   ├── deployspec.yml  # Deploy infrastructure and services
│   └── promotespec.yml # Promote artifacts between environments
└── infra/              # Terraform infrastructure code
    ├── environments/   # Environment-specific configurations
    │   ├── dbs-dev/   # Development environment
    │   ├── ppe/       # Pre-production environment
    │   └── prod/      # Production environment
    └── module/        # Reusable Terraform module
```

## Buildspecs

### buildspec.yml

Builds and packages Commerce applications:

- **Builds Applications**: Compiles shopping-cart, product-order, central, and metrics-processor
- **Builds Docker Images**: Creates Docker images for ECS services (shopping-cart, product-order, central)
- **Packages Lambdas**: Creates ZIP packages for Lambda functions (metrics-processor, business-processor)
- **Pushes to ECR**: Uploads Docker images to AWS ECR repositories
- **Artifacts**: Produces `version.properties` and Lambda ZIP files

**Services Built:**

- `shopping-cart` - ECS service
- `product-order` - ECS service
- `central` - ECS service
- `metrics-processor` - Lambda function

### deployspec.yml

Deploys infrastructure and services:

- **Terraform Deployment**: Initializes and applies Terraform configuration
- **Environment Selection**: Maps `ENV` variable to Terraform environment (`dev` → `dbs-dev`, `ppe` → `ppe`, `prod` → `prod`)
- **ECS Deployment**: Forces new deployment for ECS services and waits for stability
- **Infrastructure Updates**: Updates all infrastructure resources (API Gateway, ALB, ECS, Lambda, etc.)

**Deployment Flow:**

1. Initialize Terraform
2. Plan infrastructure changes
3. Apply infrastructure changes
4. Force new ECS deployment
5. Wait for services to stabilize

### promotespec.yml

Promotes artifacts between environments:

- **Image Promotion**: Copies Docker images from source environment to target environment
- **Lambda Promotion**: Copies Lambda ZIP files to target environment S3 bucket
- **Artifact Transfer**: Transfers build artifacts between environment-specific ECR repositories and S3 buckets

**Promotion Flow:**

- `dev` → `ppe`: Promotes images and Lambda packages
- `ppe` → `prod`: Promotes images and Lambda packages

## Infrastructure

### Terraform Module

The `infra/module/` directory contains reusable Terraform modules that define all infrastructure resources:

**ECS Services:**

- `ecs-shoppingcart.tf` - Shopping cart ECS service
- `ecs-productorder.tf` - Product order ECS service
- `ecs-central.tf` - Central ECS service

**Lambda Functions:**

- `lambda-metricsprocessor.tf` - Metrics processor Lambda
- `lambda-businessprocessor.tf` - Business processor Lambda
- `lambda-layer.tf` - Shared Lambda layer

**IAM Roles:**

- `iam-ecs-container.tf` - ECS container execution role
- `iam-shoppingcart.tf` - Shopping cart service role
- `iam-productorder.tf` - Product order service role
- `iam-central.tf` - Central service role
- `iam-metricsprocessor.tf` - Metrics processor Lambda role
- `iam-businessprocessor.tf` - Business processor Lambda role

**API Gateway & Networking:**

- `api-gateway.tf` - HTTP API Gateway
- `api-gateway-route.tf` - API Gateway routes
- `api-gateway-domain.tf` - API Gateway custom domain
- `alb-listener-rule.tf` - ALB listener rules for path-based routing
- `route53.tf` - Route53 DNS records

**Data & Storage:**

- `kinesis.tf` - Kinesis Data Stream for metrics
- `dynamodb.tf` - DynamoDB tables
- `data.tf` - Data sources (VPC, subnets, security groups, ALB, etc.)

**Configuration:**

- `variables.tf` - Module input variables
- `locals.tf` - Local values and computed configurations

### Environments

Each environment directory (`dbs-dev/`, `ppe/`, `prod/`) contains:

- **config.tf** - Terraform backend configuration (S3 state bucket)
- **main.tf** - Environment-specific module instantiation with variables
- **outputs.tf** - Environment-specific outputs

**Environment Variables:**

| Environment | DBS Environment | Domain                     | State Bucket                |
| ----------- | --------------- | -------------------------- | --------------------------- |
| `dbs-dev`   | `dbs-dev`       | `dbs-dev.amdocs-dbs.cloud` | `dbs-dev-commerce-tfstate`  |
| `ppe`       | `ppe`           | `ppe.amdocs-dbs.cloud`     | `dbs-ppe-commerce-tfstate`  |
| `prod`      | `prod`          | `amdocs-dbs.com`           | `dbs-prod-commerce-tfstate` |

## Deployment

### Prerequisites

- AWS CLI configured with appropriate credentials
- Terraform 1.12.2+ installed
- Access to AWS CodeBuild projects
- Access to environment-specific S3 state buckets

### Build Process

1. **Build Applications** (`buildspec.yml`):

   ```bash
   # Triggered by CodeBuild
   # Builds applications, creates Docker images, packages Lambdas
   ```

2. **Deploy Infrastructure** (`deployspec.yml`):

   ```bash
   # Triggered by CodeBuild
   # Deploys Terraform infrastructure and ECS services
   ```

3. **Promote Artifacts** (`promotespec.yml`):
   ```bash
   # Triggered manually or by CodeBuild
   # Promotes images and Lambda packages between environments
   ```

### Manual Terraform Deployment

To deploy infrastructure manually:

```bash
# Navigate to environment directory
cd cicd/infra/environments/dbs-dev

# Initialize Terraform
terraform init

# Plan changes
terraform plan

# Apply changes
terraform apply
```

## Services

### ECS Services

- **shopping-cart** - Shopping Cart Management API (TMF663)
- **product-order** - Product Ordering Management API (TMF622)
- **central** - Central service for shared functionality

### Lambda Functions

- **metrics-processor** - Processes metrics from Kinesis stream
- **business-processor** - Business logic processing

### Infrastructure Components

- **API Gateway** - HTTP API Gateway for external access
- **Shared ALB** - Application Load Balancer for internal routing
- **Kinesis** - Data stream for metrics collection
- **DynamoDB** - Tables for business data
- **Route53** - DNS records for API domains
- **CloudWatch** - Log groups for service logs

## Configuration

### Environment-Specific Settings

Each environment configures:

- **CPU/Memory** - ECS task CPU and memory allocation
- **Task Count** - Number of ECS tasks per service
- **Log Retention** - CloudWatch log retention period
- **Log Level** - Application log level
- **Domain Names** - Environment-specific domain configurations

### Variables

Key module variables:

- `group` - Project group name (`commerce-v3`)
- `env` - Environment name (`dev`, `ppe`, `prod`)
- `cx_env` - ConnectX environment name
- `dbs_hosted_zone` - DBS hosted zone domain
- `cx_hosted_zone` - ConnectX hosted zone domain
- Service-specific CPU, memory, and log retention settings

## Documentation

For detailed infrastructure documentation, see:

- [`docs/shared-api-gateway-deployment.md`](../docs/shared-api-gateway-deployment.md) - Complete infrastructure deployment guide
- [`docs/cicd-setup.md`](../docs/cicd-setup.md) - CI/CD pipeline setup guide

## Notes

- **State Management**: Each environment uses a separate S3 bucket for Terraform state
- **Image Tagging**: Docker images are tagged with commit SHA and timestamp
- **Path-Based Routing**: ALB uses path patterns (`/shoppingCart*`, `/productOrder*`, `/central*`) for routing
- **API Gateway Rewriting**: API Gateway strips `/commerce` prefix before forwarding to ALB
- **Environment Promotion**: Artifacts are promoted sequentially: `dev` → `ppe` → `prod`
