resource "aws_lambda_function" "commerce_v3_business_processor" {
  function_name = "${var.group}-${var.env}-${local.business_processor_app_name}"
  role          = aws_iam_role.commerce_v3_business_processor.arn
  handler       = "main.handler"
  runtime       = local.runtime_env
  timeout       = 30
  memory_size   = var.business_processor_memory

  filename         = "../../../../${local.business_processor_app_name}.zip"
  source_code_hash = filebase64sha256("../../../../${local.business_processor_app_name}.zip")

  layers = [aws_lambda_layer_version.commerce_v3.arn]

  vpc_config {
    subnet_ids         = data.aws_subnets.private.ids
    security_group_ids = [data.aws_security_group.secgrp.id]
  }

  environment {
    variables = {
      ENV                 = var.env
      DYNAMODB_TABLE_NAME = aws_dynamodb_table.commerce_v3_business_events.name
      LOG_LEVEL           = var.log_level
    }
  }
}


resource "aws_sns_topic_subscription" "commerce_v3" {
  topic_arn = aws_sns_topic.commerce_v3.arn
  protocol  = "lambda"
  endpoint  = aws_lambda_function.commerce_v3_business_processor.arn
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.business_processor_commerce_v3_subscription_dlq.arn
  })
}

resource "aws_lambda_permission" "business_processor_commerce_v3_sns_invoke" {
  statement_id  = "AllowExecutionFromCommerceV3SNS"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.commerce_v3_business_processor.function_name
  principal     = "sns.amazonaws.com"
  source_arn    = aws_sns_topic.commerce_v3.arn
}

resource "aws_sqs_queue_policy" "commerce_v3_topic_dlq" {
  queue_url = aws_sqs_queue.business_processor_commerce_v3_subscription_dlq.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = "*"
      Action    = "sqs:SendMessage"
      Resource  = aws_sqs_queue.business_processor_commerce_v3_subscription_dlq.arn
      Condition = {
        ArnEquals = {
          "aws:SourceArn" = aws_sns_topic.commerce_v3.arn
        }
      }
    }]
  })
}
