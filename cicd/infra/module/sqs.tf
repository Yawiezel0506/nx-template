resource "aws_sqs_queue" "business_processor_commerce_v3_subscription_dlq" {
  name = "${var.group}-${var.env}-${local.business_processor_app_name}-subscription-dlq"
}