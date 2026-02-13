resource "aws_apigatewayv2_vpc_link" "commerce_v3" {
  name               = "${var.group}-${var.env}"
  security_group_ids = [data.aws_security_group.secgrp.id]
  subnet_ids         = data.aws_subnets.private.ids
}

resource "aws_apigatewayv2_api" "commerce_v3" {
  name          = "${var.group}-${var.env}"
  description   = "Commerce v3 API Gateway for commerce 3 services"
  protocol_type = "HTTP"
  cors_configuration {
    allow_credentials = false
    allow_headers     = ["*"]
    allow_methods     = ["DELETE", "GET", "OPTIONS", "PATCH", "POST", "HEAD"]
    allow_origins     = ["*"]
    expose_headers    = ["*"]
    max_age           = 7200
  }
}

resource "aws_cloudwatch_log_group" "commerce_v3_apigw" {
  name              = "/aws/vendedlogs/commerce-v3-${var.env}-api-gateway"
  retention_in_days = 14
}

resource "aws_apigatewayv2_stage" "commerce_v3" {
  api_id        = aws_apigatewayv2_api.commerce_v3.id
  name          = "$default"
  deployment_id = aws_apigatewayv2_deployment.commerce_v3.id
  default_route_settings {
    throttling_burst_limit   = 2000
    throttling_rate_limit    = 4000
    detailed_metrics_enabled = true
  }
  access_log_settings {
    destination_arn = aws_cloudwatch_log_group.commerce_v3_apigw.arn
    format = jsonencode({
      clientIp           = "$context.identity.sourceIp"
      timestamp          = "$context.requestTime"
      httpMethod         = "$context.httpMethod"
      path               = "$context.path"
      protocol           = "$context.protocol"
      status             = "$context.status"
      bytesSent          = "$context.responseLength"
      totalLatencyMs     = "$context.responseLatency"
      backendLatencyMs   = "$context.integrationLatency"
      apiRequestId       = "$context.requestId"
      userAgent          = "$context.identity.userAgent"
      requestId          = "$context.requestId"
      integrationLatency = "$context.integrationLatency"
      responseLatency    = "$context.responseLatency"
    })
  }
}


resource "aws_apigatewayv2_integration" "commerce_v3" {
  api_id                 = aws_apigatewayv2_api.commerce_v3.id
  connection_type        = "VPC_LINK"
  integration_method     = "ANY"
  integration_type       = "HTTP_PROXY"
  payload_format_version = "1.0"
  integration_uri        = data.aws_lb_listener.commerce.arn
  connection_id          = aws_apigatewayv2_vpc_link.commerce_v3.id
  tls_config {
    server_name_to_verify = local.commerce_v3_domain_name
  }
}



resource "aws_apigatewayv2_deployment" "commerce_v3" {
  api_id = aws_apigatewayv2_api.commerce_v3.id

  triggers = {
    redeployment = sha1(join(",", tolist([
      jsonencode(aws_apigatewayv2_integration.commerce_v3),
      jsonencode(aws_apigatewayv2_route.commerce_3),
    ])))
  }

  depends_on = [
    aws_apigatewayv2_integration.commerce_v3,
    aws_apigatewayv2_route.commerce_3
  ]

  lifecycle {
    create_before_destroy = true
  }
}

