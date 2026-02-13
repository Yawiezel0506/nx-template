resource "aws_lb_target_group" "commerce_v3_product_order" {
  name        = "${var.group}-${var.env}-${local.product_order_app_name}"
  port        = local.ecs_port
  protocol    = "HTTP"
  vpc_id      = data.aws_vpc.vpc.id
  target_type = "ip"

  health_check {
    path                = "/health"
    protocol            = "HTTP"
    interval            = 60
    timeout             = 5
    healthy_threshold   = 5
    unhealthy_threshold = 2
    port                = "traffic-port"
  }
}

resource "aws_cloudwatch_log_group" "commerce_v3_product_order" {
  name              = "/ecs/${var.group}-${var.env}-${local.product_order_app_name}"
  retention_in_days = var.product_order_retention_log
}

resource "aws_ecr_repository" "commerce_v3_product_order" {
  name                 = "${var.group}-${var.env}-${local.product_order_app_name}"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_ecs_task_definition" "commerce_v3_product_order" {
  family                   = "${var.group}-${var.env}-${local.product_order_app_name}"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = var.product_order_service_cpu
  memory                   = var.product_order_service_memory
  execution_role_arn       = aws_iam_role.commerce_v3_container.arn
  task_role_arn            = aws_iam_role.commerce_v3_product_order.arn
  container_definitions = jsonencode([
    {
      name   = local.product_order_app_name
      image  = "${aws_ecr_repository.commerce_v3_product_order.repository_url}:latest"
      cpu    = var.product_order_service_cpu
      memory = var.product_order_service_memory
      portMappings = [
        {
          hostPort      = local.ecs_port
          containerPort = local.ecs_port
        }
      ]
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          awslogs-group         = aws_cloudwatch_log_group.commerce_v3_product_order.name
          awslogs-region        = data.aws_region.current.name
          awslogs-stream-prefix = local.product_order_app_name
        }
      }
      healthCheck = {
        command     = ["CMD-SHELL", "curl -f http://localhost:${local.ecs_port}/health || exit 1"]
        interval    = 60
        timeout     = 10
        retries     = 3
        startPeriod = 30
      }
      environment = [
        {
          name  = "ENV"
          value = var.env
        },
        {
          name  = "LOG_LEVEL"
          value = var.log_level
        },
        {
          name  = "APP_NAME"
          value = local.product_order_app_name
        },
        {
          name  = "PORT"
          value = tostring(local.ecs_port)
        },
        {
          name  = "DB_URI_SECRET_NAME"
          value = local.db_uri_secret_name
        },
        {
          name  = "M2M_ISSUER_URL"
          value = local.m2m_issuer_url
        },
        {
          name  = "IM2M_CACHE_TTL"
          value = tostring(local.im2m_cache_ttl)
        },
        {
          name  = "CLOUDFRONT_PUBLIC_KEY_URL"
          value = local.cloudfront_public_key_url
        },
        {
          name  = "PRODUCT_CATALOG_URL"
          value = local.product_catalog_url
        },
        {
          name  = "SEQUENCES_API_URL"
          value = local.sequences_api_url
        },
        {
          name  = "PRODUCT_INVENTORY_URL"
          value = local.product_inventory_url
        },
        {
          name  = "CUSTOMER_MNG_URL"
          value = local.customer_mng_url
        },
        {
          name  = "ACCOUNT_MANAGEMENT_URL"
          value = local.account_management_url
        },
        {
          name  = "RESOURCE_INVENTORY_URL"
          value = local.resource_inventory_url
        },
        {
          name  = "EXIT_POINT_URL"
          value = local.exit_point_url
        },
        {
          name  = "API_HOST"
          value = local.commerce_v3_domain_name
        },
        {
          name  = "API_KEY_TABLE_NAME"
          value = "apikeys"
        },
        {
          name  = "KINESIS_STREAM_NAME"
          value = aws_kinesis_stream.commerce_v3.name
        },
        {
          name  = "METRICS_BATCH_SIZE"
          value = tostring(local.metrics_batch_size)
        },
        {
          name  = "METRICS_FLUSH_INTERVAL_MS"
          value = tostring(local.metrics_flush_interval_ms)
        },
        {
          name  = "METRICS_MAX_QUEUE_SIZE"
          value = tostring(local.metrics_max_queue_size)
        },
        {
          name  = "TAX_GATEWAY_URL"
          value = local.tax_gateway_url
        },
        {
          name  = "SHOPPING_CART_URL"
          value = local.shopping_cart_url
        }
      ]
    }
  ])
}

resource "aws_ecs_service" "commerce_v3_product_order" {
  name                   = "${var.group}-${var.env}-${local.product_order_app_name}"
  cluster                = data.aws_ecs_cluster.commerce.id
  task_definition        = aws_ecs_task_definition.commerce_v3_product_order.arn
  desired_count          = var.ecs_init_task_amount
  launch_type            = "FARGATE"
  enable_execute_command = true

  network_configuration {
    subnets          = data.aws_subnets.private.ids
    security_groups  = [data.aws_security_group.secgrp.id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.commerce_v3_product_order.arn
    container_name   = local.product_order_app_name
    container_port   = local.ecs_port
  }

  lifecycle {
    create_before_destroy = true
    ignore_changes        = [desired_count]
  }
}

resource "aws_appautoscaling_target" "commerce_v3_product_order" {
  max_capacity       = var.ecs_max_task_amount
  min_capacity       = var.ecs_min_task_amount
  resource_id        = "service/${data.aws_ecs_cluster.commerce.cluster_name}/${aws_ecs_service.commerce_v3_product_order.name}"
  scalable_dimension = "ecs:service:DesiredCount"
  service_namespace  = "ecs"
}

resource "aws_appautoscaling_policy" "commerce_v3_product_order_cpu" {
  name               = "${var.group}-${var.env}-${local.product_order_app_name}-cpu-target-tracking"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.commerce_v3_product_order.resource_id
  scalable_dimension = aws_appautoscaling_target.commerce_v3_product_order.scalable_dimension
  service_namespace  = aws_appautoscaling_target.commerce_v3_product_order.service_namespace

  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageCPUUtilization"
    }
    target_value       = 60
    scale_out_cooldown = 60
    scale_in_cooldown  = 120
  }
}

resource "aws_appautoscaling_policy" "commerce_v3_product_order_memory" {
  name               = "${var.group}-${var.env}-${local.product_order_app_name}-memory-target-tracking"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.commerce_v3_product_order.resource_id
  scalable_dimension = aws_appautoscaling_target.commerce_v3_product_order.scalable_dimension
  service_namespace  = aws_appautoscaling_target.commerce_v3_product_order.service_namespace

  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageMemoryUtilization"
    }
    target_value = 70
  }
}
