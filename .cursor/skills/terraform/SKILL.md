---
name: terraform
description: Terraform conventions and architecture patterns for infrastructure code
disable-model-invocation: true
---

# Terraform

Terraform conventions and architecture patterns for infrastructure code.

## Instructions

When the user requests `/terraform` or "terraform conventions", provide guidance based on these conventions:

## Architecture

### Single Module Pattern

**CRITICAL:** Follow the current single-module architecture:

- **Module folder**: `cicd/infra/module/` - Contains all resources in one module
- **Environment folders**: `cicd/infra/environments/{env}/` - Call the module, pass variables only
- **Don't invent new patterns** - Follow existing structure exactly

### Environment Files (`environments/*/`)

**Rules:**

1. **Only call module folder**: Use `module "commerce" { source = "../../module" }`
2. **Never call specific resource files** - Only reference the module folder
3. **Only pass variables** that change between environments:
   - `env`, `cx_env`
   - `dbs_hosted_zone`, `cx_hosted_zone`
   - `other_domains_dbs_hosted_zone`, `other_domains_cx_hosted_zone`
   - Service-specific: CPU, memory, retention_log
   - `log_level`, `ecs_service_tasks_count`
4. **Never use data sources** in environment files
5. **Never call specific resource files** directly from environment files

**Example:**

```terraform
# cicd/infra/environments/dbs-dev/main.tf
module "commerce" {
  source = "../../module"

  group                         = "commerce-v3"
  env                           = "dev"
  cx_env                        = "dbs-dev"
  dbs_hosted_zone               = "dbs-dev.amdocs-dbs.cloud"
  shopping_cart_service_cpu     = 1024
  shopping_cart_service_memory = 2048
  # ... other environment-specific variables
}
```

## Locals vs Variables vs Data Sources

### Locals (`locals.tf`)

**Use locals for:**

- Constants that don't change between environments:
  - App names: `shopping_cart_app_name = "shopping-cart"`
  - Organization: `organization = "cx"`
  - Ports: `ecs_port = 3000`
  - Runtime: `runtime_env = "nodejs22.x"`
- Derived values computed from variables:
  - Domain names: `commerce_v3_domain_name = "${local.commerce_v3_domain_name_prefix}.${var.dbs_hosted_zone}"`
  - URLs: `product_catalog_url = var.env == "dev" ? local.product_catalog_public_url : local.product_catalog_internal_url`
- Secret names: `db_uri_secret_name = "commerce-${var.env}-docdb-secret"`

**Don't put too simple things in locals** - Reference existing examples in `locals.tf` for guidance.

### Variables (`variables.tf`)

**Use variables for:**

- Values that change between environments:
  - Environment identifiers: `env`, `cx_env`
  - Hosted zones: `dbs_hosted_zone`, `cx_hosted_zone`
  - Service configuration: `shopping_cart_service_cpu`, `shopping_cart_service_memory`
  - Logging: `log_level`, `shopping_cart_retention_log`
  - Scaling: `ecs_service_tasks_count`

**Default Values - CRITICAL Rules:**

1. **PREFER NO DEFAULT VALUES** - Variables should be explicitly set in environment files
2. **Only use defaults if very useful** - Defaults hide configuration and make it unclear what values are actually used
3. **Always discuss with user** - If suggesting a default value, explain the benefits and get user approval
4. **Explicit is better than implicit** - Environment files should explicitly pass all values

**When defaults might be acceptable (discuss first):**

- Truly optional features that can be safely disabled (e.g., `enable_feature_x = false`)
- Values that are identical across all environments and unlikely to change
- Backward compatibility for existing configurations

**Example (Preferred - No Default):**

```terraform
variable "shopping_cart_service_cpu" {
  description = "Shopping cart Service CPU"
  type        = number
}
```

**Example (Avoid - With Default):**

```terraform
# ❌ AVOID - Default hides configuration
variable "shopping_cart_service_cpu" {
  description = "Shopping cart Service CPU"
  type        = number
  default     = 1024
}
```

### Data Sources (`data.tf`)

**CRITICAL Rules:**

1. **Only use data sources for existing AWS resources NOT created by us**
2. **NEVER use data sources for resources we create ourselves** - Use direct resource references instead

**Examples of data sources (existing resources):**

- VPC, subnets, security groups: `data.aws_vpc.vpc`, `data.aws_subnets.private`, `data.aws_security_group.secgrp`
- ALB/Load balancers: `data.aws_lb.commerce`, `data.aws_lb_listener.commerce`
- Secrets: `data.aws_secretsmanager_secret.commerce_db`
- DynamoDB tables (existing): `data.aws_dynamodb_table.api_key_table`
- Route53 zones: `data.aws_route53_zone.dbs`
- ACM certificates: `data.aws_acm_certificate.dbs`
- ECS clusters (existing): `data.aws_ecs_cluster.commerce`
- SNS topics (existing): `data.aws_sns_topic.shopping_cart`
- ElastiCache (existing): `data.aws_elasticache_serverless_cache.commerce_v3_valkey`

**For resources we create, use direct references:**

```terraform
# ✅ CORRECT - Direct reference to resource we create
resource "aws_lambda_function" "commerce_v3_business_processor" {
  environment {
    variables = {
      DYNAMODB_TABLE_NAME = aws_dynamodb_table.commerce_v3_business_events.name
    }
  }
}

# ❌ WRONG - Don't use data source for our own resources
data "aws_dynamodb_table" "business_events" {
  name = "${var.group}-business-events"
}
```

## Resource Naming

### External Name (AWS Resource Name)

**CRITICAL:** **ALL resource names MUST include `${var.env}` for environment isolation**

**Pattern:** `${var.group}-${var.env}-${local.app_name}` or `${var.group}-${var.env}-${resource-type}`

**Examples:**

- IAM roles: `"${var.group}-${var.env}-${local.shopping_cart_app_name}"`, `"${var.group}-${var.env}-${local.metrics_processor_app_name}"`
- Lambda functions: `"${var.group}-${var.env}-${local.business_processor_app_name}"`
- ECS services: `"${var.group}-${var.env}-${local.shopping_cart_app_name}"`
- Target groups: `"${var.group}-${var.env}-${local.shopping_cart_app_name}"`
- CloudWatch log groups: `"/ecs/${var.group}-${var.env}-${local.shopping_cart_app_name}"`
- ECR repositories: `"${var.group}-${var.env}-${local.shopping_cart_app_name}"`
- DynamoDB tables: `"${var.group}-${var.env}-business-events"`
- Kinesis streams: `"${var.group}-${var.env}-${local.metrics_processor_app_name}"`
- Autoscaling policies: `"${var.group}-${var.env}-${local.shopping_cart_app_name}-cpu-target-tracking"`, `"${var.group}-${var.env}-${local.shopping_cart_app_name}-memory-target-tracking"`

### Internal Name (Terraform Resource Label)

**Pattern:** `commerce_v3_${resource_type}` or `${var.group}_${resource_type}`

**Examples:**

- `aws_iam_role.commerce_v3_shopping_cart`
- `aws_lambda_function.commerce_v3_metrics_processor`
- `aws_ecs_task_definition.commerce_v3_shopping_cart`
- `aws_lb_target_group.commerce_v3_shopping_cart`
- `aws_dynamodb_table.commerce_v3_business_events`
- `aws_kinesis_stream.commerce_v3`

## File Organization

### Core Files (One file each)

- **`data.tf`**: All data sources in one file
- **`locals.tf`**: All local values in one file
- **`variables.tf`**: All input variables in one file

### Resource Files

**Organize by service/resource type:**

**Pattern 1:** `{resource-type}-{service}.tf` (for service-specific resources)

- `ecs-shoppingcart.tf`
- `ecs-productorder.tf`
- `ecs-central.tf`
- `lambda-metricsprocessor.tf`
- `lambda-businessprocessor.tf`
- `iam-shoppingcart.tf`
- `iam-productorder.tf`
- `iam-central.tf`
- `iam-businessprocessor.tf`
- `iam-metricsprocessor.tf`

**Pattern 2:** `{resource-type}.tf` (for shared resources)

- `kinesis.tf` - Shared Kinesis stream
- `dynamodb.tf` - Shared DynamoDB table
- `api-gateway.tf` - API Gateway resources
- `api-gateway-domain.tf` - API Gateway domain
- `api-gateway-route.tf` - API Gateway routes
- `alb-listener-rule.tf` - ALB listener rules
- `route53.tf` - Route53 records
- `lambda-layer.tf` - Lambda layer
- `iam-ecs-container.tf` - Shared ECS container IAM role

## Tags

**CRITICAL:** **DO NOT use tags**

- No tags in resources
- No tags in provider defaults
- No tags in locals
- No tags anywhere

## Empty Parameters

**CRITICAL:** **DO NOT include parameters with empty strings**

- If a parameter is not used, omit it entirely
- Don't include `description = ""` or `value = ""`
- Only include parameters that have actual values

## Reference Examples

### Good Patterns

```terraform
# locals.tf - Constants and derived values
locals {
  shopping_cart_app_name = "shopping-cart"
  commerce_v3_domain_name = "${local.commerce_v3_domain_name_prefix}.${var.dbs_hosted_zone}"
}

# variables.tf - Environment-specific values
variable "shopping_cart_service_cpu" {
  description = "Shopping cart Service CPU"
  type        = number
}

# data.tf - Only existing AWS resources
data "aws_vpc" "vpc" {
  filter {
    name   = "tag:Name"
    values = ["dbx-digital-${var.cx_env}-main-vpc"]
  }
}

# Resource file - Direct reference to our resources
resource "aws_lambda_function" "commerce_v3_business_processor" {
  function_name = "${var.group}-${var.env}-${local.business_processor_app_name}"
  environment {
    variables = {
      DYNAMODB_TABLE_NAME = aws_dynamodb_table.commerce_v3_business_events.name
    }
  }
}

# Autoscaling target - Uses ECS service name which includes env
resource "aws_appautoscaling_target" "commerce_v3_shopping_cart" {
  max_capacity       = var.shopping_cart_autoscaling_max_capacity
  min_capacity       = var.shopping_cart_autoscaling_min_capacity
  resource_id        = "service/${data.aws_ecs_cluster.commerce.cluster_name}/${aws_ecs_service.commerce_v3_shopping_cart.name}"
  scalable_dimension = "ecs:service:DesiredCount"
  service_namespace  = "ecs"
}

# Autoscaling policy - Name includes env
resource "aws_appautoscaling_policy" "commerce_v3_shopping_cart_cpu" {
  name               = "${var.group}-${var.env}-${local.shopping_cart_app_name}-cpu-target-tracking"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.commerce_v3_shopping_cart.resource_id
  scalable_dimension = aws_appautoscaling_target.commerce_v3_shopping_cart.scalable_dimension
  service_namespace  = aws_appautoscaling_target.commerce_v3_shopping_cart.service_namespace

  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageCPUUtilization"
    }
    target_value       = var.shopping_cart_autoscaling_cpu_target
    scale_out_cooldown = var.shopping_cart_autoscaling_scale_out_cooldown
    scale_in_cooldown  = var.shopping_cart_autoscaling_scale_in_cooldown
  }
}
```

### Bad Patterns

```terraform
# ❌ WRONG - Data source for our own resource
data "aws_dynamodb_table" "business_events" {
  name = "${var.group}-business-events"
}

# ❌ WRONG - Resource name missing env (should include ${var.env})
resource "aws_lambda_function" "example" {
  function_name = "${var.group}-${local.app_name}"
}

# ❌ WRONG - Autoscaling policy name missing env
resource "aws_appautoscaling_policy" "example" {
  name = "${var.group}-${local.app_name}-cpu-target-tracking"
}

# ❌ WRONG - Tags
resource "aws_lambda_function" "example" {
  tags = {
    Environment = var.env
  }
}

# ❌ WRONG - Empty string parameter
resource "aws_lambda_function" "example" {
  description = ""
}

# ❌ WRONG - Calling specific resource file from environment
module "lambda" {
  source = "../../module/lambda-metricsprocessor.tf"
}

# ❌ WRONG - Default value hides configuration
variable "shopping_cart_service_cpu" {
  description = "Shopping cart Service CPU"
  type        = number
  default     = 1024  # Should be explicitly set in environment files
}
```

## Enforcement

When working with Terraform:

1. **Follow current architecture** - Don't invent new patterns
2. **Environment files only call module folder** - Never call specific resource files
3. **Use locals for constants** - Variables for environment-specific values
4. **Data sources only for existing resources** - Direct references for our resources
5. **Follow naming conventions** - External vs internal names
6. **Organize files by service/resource type** - Reference existing file structure
7. **No tags** - Ever
8. **No empty parameters** - Omit unused parameters
9. **Prefer no default values** - Variables should be explicitly set in environment files, only use defaults if very useful and discuss with user first
