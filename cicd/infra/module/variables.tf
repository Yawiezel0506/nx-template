variable "group" {
  description = "Group name of the project"
  type        = string
}

variable "env" {
  description = "Environment name of the project"
  type        = string
}

variable "cx_env" {
  description = "ConnectX environment name of the project"
  type        = string
}

variable "dbs_hosted_zone" {
  description = "DBS hosted zone used by project for route53 record"
  type        = string
}

variable "cx_hosted_zone" {
  description = "ConnectX hosted zone used by project for route53 record"
  type        = string
}

variable "other_domains_dbs_hosted_zone" {
  description = "DBS hosted zone used by project for external domain url"
  type        = string
}

variable "other_domains_cx_hosted_zone" {
  description = "ConnectX hosted zone used by project for external domain url"
  type        = string
}

variable "shopping_cart_service_cpu" {
  description = "Shopping cart Service CPU"
  type        = number

}

variable "shopping_cart_service_memory" {
  description = "Shopping cart Service Memory"
  type        = number
}

variable "shopping_cart_retention_log" {
  description = "Log retention period for shopping cart service"
  type        = number
}

variable "product_order_service_cpu" {
  description = "Product order Service CPU"
  type        = number
}

variable "product_order_service_memory" {
  description = "Product order Service Memory"
  type        = number
}

variable "product_order_retention_log" {
  description = "Log retention period for product order service"
  type        = number
}

variable "central_service_cpu" {
  description = "Central Service CPU"
  type        = number
}

variable "central_service_memory" {
  description = "Central Service Memory"
  type        = number
}

variable "central_retention_log" {
  description = "Log retention period for central service"
  type        = number
}

variable "business_processor_memory" {
  description = "Business processor Lambda Memory"
  type        = number
}

variable "metrics_processor_memory" {
  description = "Metrics processor Lambda Memory"
  type        = number
}

variable "log_level" {
  description = "Log level for the services"
  type        = string
}

variable "ecs_init_task_amount" {
  description = "Initial number of ECS tasks for all services"
  type        = number
}

variable "ecs_min_task_amount" {
  description = "Minimum number of ECS tasks for all services"
  type        = number
}

variable "ecs_max_task_amount" {
  description = "Maximum number of ECS tasks for all services"
  type        = number
}
