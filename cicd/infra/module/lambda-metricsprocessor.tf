resource "aws_lambda_function" "commerce_v3_metrics_processor" {
  function_name = "${var.group}-${var.env}-${local.metrics_processor_app_name}"
  role          = aws_iam_role.commerce_v3_metrics_processor.arn
  handler       = "main.handler"
  runtime       = local.runtime_env
  timeout       = 30
  memory_size   = var.metrics_processor_memory

  filename         = "../../../../${local.metrics_processor_app_name}.zip"
  source_code_hash = filebase64sha256("../../../../${local.metrics_processor_app_name}.zip")

  layers = [aws_lambda_layer_version.commerce_v3.arn]

  vpc_config {
    subnet_ids         = data.aws_subnets.private.ids
    security_group_ids = [data.aws_security_group.secgrp.id]
  }

  environment {
    variables = {
      ENV                 = var.env
      REDIS_HOST          = data.aws_elasticache_serverless_cache.commerce_v3_valkey.endpoint.address
      REDIS_PORT          = tostring(data.aws_elasticache_serverless_cache.commerce_v3_valkey.endpoint.port)
      KINESIS_STREAM_NAME = aws_kinesis_stream.commerce_v3.name
      LOG_LEVEL           = var.log_level
    }
  }
}

resource "aws_lambda_event_source_mapping" "metrics_processor_kinesis_trigger" {
  event_source_arn  = aws_kinesis_stream.commerce_v3.arn
  function_name     = aws_lambda_function.commerce_v3_metrics_processor.arn
  starting_position = "LATEST"
  batch_size        = 100
}
