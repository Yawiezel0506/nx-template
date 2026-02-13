resource "aws_iam_role" "commerce_v3_shopping_cart" {
  name = "${var.group}-${var.env}-${local.shopping_cart_app_name}"

  assume_role_policy = jsonencode({

    Version : "2012-10-17",
    Statement : [
      {
        Action : "sts:AssumeRole",
        Principal : {
          Service : "ecs-tasks.amazonaws.com"
        },
        Effect : "Allow",
        Sid : ""
      }
    ]
  })
}


resource "aws_iam_role_policy" "commerce_v3_shopping_cart" {
  name = "${var.group}-${var.env}-${local.shopping_cart_app_name}"
  role = aws_iam_role.commerce_v3_shopping_cart.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "secretsmanager:GetSecretValue"
        ]
        Resource = data.aws_secretsmanager_secret.commerce_db.arn
      },
      {
        Effect = "Allow"
        Action = [
          "dynamodb:Query",
          "dynamodb:GetItem"
        ]
        Resource = data.aws_dynamodb_table.api_key_table.arn
      },
      {
        Effect = "Allow"
        Action = [
          "kinesis:PutRecord",
          "kinesis:PutRecords"
        ]
        Resource = aws_kinesis_stream.commerce_v3.arn
      }
    ]
  })
}
