resource "aws_iam_role" "commerce_v3_central" {
  name = "${var.group}-${var.env}-${local.central_app_name}"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Principal = {
          Service = "ecs-tasks.amazonaws.com"
        }
        Effect = "Allow"
      }
    ]
  })
}

resource "aws_iam_role_policy" "commerce_v3_central" {
  name = "${var.group}-${var.env}-${local.central_app_name}"
  role = aws_iam_role.commerce_v3_central.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "dynamodb:Query",
          "dynamodb:GetItem",
        ]
        Resource = [
          aws_dynamodb_table.commerce_v3_business_events.arn,
          data.aws_dynamodb_table.api_key_table.arn
        ]
      }
    ]
  })
}
