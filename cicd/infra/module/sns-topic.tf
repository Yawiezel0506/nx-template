resource "aws_sns_topic" "commerce_v3" {
  name         = "${var.group}-${var.env}"
  display_name = "ConnectX Commerce V3"
}