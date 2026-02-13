resource "aws_iam_role" "commerce_v3_metrics_processor" {
  name = "${var.group}-${var.env}-${local.metrics_processor_app_name}"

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

resource "aws_iam_role_policy" "commerce_v3_metrics_processor" {
  name = "${var.group}-${var.env}-${local.metrics_processor_app_name}"
  role = aws_iam_role.commerce_v3_metrics_processor.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "kinesis:DescribeStream",
          "kinesis:GetRecords",
          "kinesis:GetShardIterator",
          "kinesis:ListShards"
        ]
        Resource = aws_kinesis_stream.commerce_v3.arn
      }
    ]
  })
}
resource "aws_iam_role_policy_attachment" "commerce_v3_metrics_processor_vpc_access" {
  role       = aws_iam_role.commerce_v3_metrics_processor.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaVPCAccessExecutionRole"
}
