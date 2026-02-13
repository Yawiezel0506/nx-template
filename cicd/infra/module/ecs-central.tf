resource "aws_lb_target_group" "commerce_v3_central" {
  name        = "${var.group}-${var.env}-${local.central_app_name}"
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

resource "aws_cloudwatch_log_group" "commerce_v3_central" {
  name              = "/ecs/${var.group}-${var.env}-${local.central_app_name}"
  retention_in_days = var.central_retention_log
}

resource "aws_ecr_repository" "commerce_v3_central" {
  name                 = "${var.group}-${var.env}-${local.central_app_name}"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_ecs_task_definition" "commerce_v3_central" {
  family                   = "${var.group}-${var.env}-${local.central_app_name}"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = var.central_service_cpu
  memory                   = var.central_service_memory
  execution_role_arn       = aws_iam_role.commerce_v3_container.arn
  task_role_arn            = aws_iam_role.commerce_v3_central.arn
  container_definitions = jsonencode([
    {
      name   = local.central_app_name
      image  = "${aws_ecr_repository.commerce_v3_central.repository_url}:latest"
      cpu    = var.central_service_cpu
      memory = var.central_service_memory
      portMappings = [
        {
          hostPort      = local.ecs_port
          containerPort = local.ecs_port
        }
      ]
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          awslogs-group         = aws_cloudwatch_log_group.commerce_v3_central.name
          awslogs-region        = data.aws_region.current.name
          awslogs-stream-prefix = local.central_app_name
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
          name  = "PORT"
          value = tostring(local.ecs_port)
        },
        {
          name  = "REDIS_HOST"
          value = data.aws_elasticache_serverless_cache.commerce_v3_valkey.endpoint.address
        },
        {
          name  = "REDIS_PORT"
          value = tostring(data.aws_elasticache_serverless_cache.commerce_v3_valkey.endpoint.port)
        },
        {
          name  = "DYNAMODB_TABLE_NAME"
          value = aws_dynamodb_table.commerce_v3_business_events.name
        },
        {
          name  = "API_KEY_TABLE_NAME"
          value = "apikeys"
        },
        {
          name  = "CLOUDFRONT_PUBLIC_KEY_URL"
          value = local.cloudfront_public_key_url
        }
      ]
    }
  ])
}

resource "aws_ecs_service" "commerce_v3_central" {
  name                   = "${var.group}-${var.env}-${local.central_app_name}"
  cluster                = data.aws_ecs_cluster.commerce.id
  task_definition        = aws_ecs_task_definition.commerce_v3_central.arn
  desired_count          = var.ecs_init_task_amount
  launch_type            = "FARGATE"
  enable_execute_command = true

  network_configuration {
    subnets          = data.aws_subnets.private.ids
    security_groups  = [data.aws_security_group.secgrp.id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.commerce_v3_central.arn
    container_name   = local.central_app_name
    container_port   = local.ecs_port
  }

  lifecycle {
    create_before_destroy = true
    ignore_changes        = [desired_count]
  }
}

resource "aws_appautoscaling_target" "commerce_v3_central" {
  max_capacity       = var.ecs_max_task_amount
  min_capacity       = var.ecs_min_task_amount
  resource_id        = "service/${data.aws_ecs_cluster.commerce.cluster_name}/${aws_ecs_service.commerce_v3_central.name}"
  scalable_dimension = "ecs:service:DesiredCount"
  service_namespace  = "ecs"
}

resource "aws_appautoscaling_policy" "commerce_v3_central_cpu" {
  name               = "${var.group}-${var.env}-${local.central_app_name}-cpu-target-tracking"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.commerce_v3_central.resource_id
  scalable_dimension = aws_appautoscaling_target.commerce_v3_central.scalable_dimension
  service_namespace  = aws_appautoscaling_target.commerce_v3_central.service_namespace

  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageCPUUtilization"
    }
    target_value       = 60
    scale_out_cooldown = 60
    scale_in_cooldown  = 120
  }
}

resource "aws_appautoscaling_policy" "commerce_v3_central_memory" {
  name               = "${var.group}-${var.env}-${local.central_app_name}-memory-target-tracking"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.commerce_v3_central.resource_id
  scalable_dimension = aws_appautoscaling_target.commerce_v3_central.scalable_dimension
  service_namespace  = aws_appautoscaling_target.commerce_v3_central.service_namespace

  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageMemoryUtilization"
    }
    target_value = 70
  }
}
