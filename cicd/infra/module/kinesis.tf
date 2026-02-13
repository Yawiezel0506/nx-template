resource "aws_kinesis_stream" "commerce_v3" {
  name             = "${var.group}-${var.env}-${local.metrics_processor_app_name}"
  shard_count      = 1
  retention_period = 24

  shard_level_metrics = [
    "IncomingRecords",
    "OutgoingRecords",
  ]
}


