
//region
data "aws_region" "current" {}

/// vpc data sources
data "aws_vpc" "vpc" {
  filter {
    name   = "tag:Name"
    values = ["dbx-digital-${var.cx_env}-main-vpc"]
  }
}

data "aws_subnets" "private" {
  filter {
    name   = "tag:Name"
    values = ["dbx-digital-${var.cx_env}-private-subnet"]
  }
}

data "aws_security_group" "secgrp" {
  vpc_id = data.aws_vpc.vpc.id
  filter {
    name   = "tag:Name"
    values = ["dbx-digital-${var.cx_env}-main-security-group"]
  }
}


//lb related resources
data "aws_lb" "commerce" {
  name = "${local.organization}-commerce"
}

data "aws_lb_listener" "commerce" {
  load_balancer_arn = data.aws_lb.commerce.arn
  port              = 443
}

data "aws_lb" "product_catalog_alb" {
  name = "cx-catalog-entity-ecs"
}

data "aws_lb" "sequences_alb" {
  name = "monops-${var.env}-seq-alb"
}


///route 53
data "aws_route53_zone" "dbs" {
  name         = var.dbs_hosted_zone
  private_zone = false
}


data "aws_acm_certificate" "dbs" {
  domain   = "*.${var.dbs_hosted_zone}"
  statuses = ["ISSUED"]
}

// db uri secret
data "aws_secretsmanager_secret" "commerce_db" {
  name = local.db_uri_secret_name
}

//apikey table
data "aws_dynamodb_table" "api_key_table" {
  name = "apikeys"
}

//cache
data "aws_elasticache_serverless_cache" "commerce_v3_valkey" {
  name = "commerce-metrics-valkey-${var.env}"
}

//ecs cluster
data "aws_ecs_cluster" "commerce" {
  cluster_name = "${local.organization}-commerce"
}
