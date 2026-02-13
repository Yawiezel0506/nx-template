resource "aws_iam_role" "commerce_v3_business_processor" {
  name = "${var.group}-${var.env}-${local.business_processor_app_name}"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
        Effect = "Allow"
      }
    ]
  })
}

resource "aws_iam_role_policy" "commerce_v3_business_processor" {
  name = "${var.group}-${var.env}-${local.business_processor_app_name}"
  role = aws_iam_role.commerce_v3_business_processor.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "dynamodb:PutItem",
          "dynamodb:GetItem",
          "dynamodb:Query",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem"
        ]
        Resource = [
          aws_dynamodb_table.commerce_v3_business_events.arn
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "commerce_v3_business_processor_vpc_access" {
  role       = aws_iam_role.commerce_v3_business_processor.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaVPCAccessExecutionRole"
}
