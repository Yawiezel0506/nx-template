resource "aws_lambda_layer_version" "commerce_v3" {
  layer_name = "${var.group}-${var.env}"

  filename         = "../../../../lambda-layer.zip"
  source_code_hash = filebase64sha256("../../../../lambda-layer.zip")

  compatible_runtimes = [local.runtime_env]
}
