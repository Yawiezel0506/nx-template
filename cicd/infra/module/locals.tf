locals {
  # Organization and domain configuration
  organization                   = "cx"
  commerce_v3_domain_name_prefix = "commerce-v3-api"
  commerce_v3_domain_name        = "${local.commerce_v3_domain_name_prefix}.${var.dbs_hosted_zone}"

  # Application configuration
  shopping_cart_app_name      = "shopping-cart"
  product_order_app_name      = "product-order"
  central_app_name            = "central"
  business_processor_app_name = "business-processor"
  metrics_processor_app_name  = "metrics-processor"
  ecs_port                    = 3000

  runtime_env = "nodejs22.x"

  # Secrets
  db_uri_secret_name = "commerce-${var.env}-docdb-secret"

  # Authentication and security URLs
  m2m_issuer_url            = "https://m2m-token-internal.${var.other_domains_cx_hosted_zone}"
  cloudfront_public_key_url = "https://internal-m2m-public-key.${var.cx_hosted_zone}"

  # External service URLs
  # Product Catalog
  product_catalog_public_url   = "https://productcatalog.${var.other_domains_dbs_hosted_zone}"
  product_catalog_internal_url = "https://${data.aws_lb.product_catalog_alb.dns_name}"
  product_catalog_url          = var.env == "dev" ? local.product_catalog_public_url : local.product_catalog_internal_url

  # Sequences API
  sequences_api_url = "http://${data.aws_lb.sequences_alb.dns_name}"

  # Customer Management
  customer_mng_public_url   = "https://customer-management.${var.other_domains_dbs_hosted_zone}"
  customer_mng_internal_url = "https://customer-management-internal.${var.other_domains_dbs_hosted_zone}"
  customer_mng_url          = var.env == "dev" ? local.customer_mng_public_url : local.customer_mng_internal_url

  # Product Inventory
  product_inventory_public_url   = "https://product-inventory-api.${var.other_domains_dbs_hosted_zone}"
  product_inventory_internal_url = "https://product-inventory-api-internal.${var.other_domains_dbs_hosted_zone}"
  product_inventory_url          = var.env == "dev" ? local.product_inventory_public_url : local.product_inventory_internal_url

  # Account Management
  account_management_public_url   = "https://account-management.${var.other_domains_dbs_hosted_zone}"
  account_management_internal_url = "https://account-management-internal.${var.other_domains_dbs_hosted_zone}"
  account_management_url          = var.env == "dev" ? local.account_management_public_url : local.account_management_internal_url

  # Resource Inventory
  resource_inventory_public_url   = "https://resource-inventory-management.${var.other_domains_dbs_hosted_zone}"
  resource_inventory_internal_url = "https://resource-inventory-management-internal.${var.other_domains_dbs_hosted_zone}"
  resource_inventory_url          = var.env == "dev" ? local.resource_inventory_public_url : local.resource_inventory_internal_url

  # Exit Point
  exit_point_url = "https://exit-point-internal.${var.dbs_hosted_zone}"

  # Tax Gateway
  tax_gateway_url = "https://tax-gateway-internal.${var.dbs_hosted_zone}"

  # Shopping Cart URL (internal service communication)
  shopping_cart_url = "https://${data.aws_lb.commerce.dns_name}/commerce"

  # Metrics batching configuration
  metrics_batch_size        = 200
  metrics_flush_interval_ms = 200
  metrics_max_queue_size    = 1000

  # M2M token cache configuration
  im2m_cache_ttl = 3600
}


locals {
  sns_filter_policy = jsonencode({
    "context.domain"  = ["commerce"]
    "context.version" = ["3.0"]
  })
}
