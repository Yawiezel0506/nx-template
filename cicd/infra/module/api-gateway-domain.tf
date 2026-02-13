resource "aws_apigatewayv2_domain_name" "commerce_v3" {
  domain_name = local.commerce_v3_domain_name

  domain_name_configuration {
    certificate_arn = data.aws_acm_certificate.dbs.arn
    endpoint_type   = "REGIONAL"
    security_policy = "TLS_1_2"
  }
}

resource "aws_apigatewayv2_api_mapping" "commerce_v3" {
  api_id      = aws_apigatewayv2_api.commerce_v3.id
  domain_name = aws_apigatewayv2_domain_name.commerce_v3.id
  stage       = aws_apigatewayv2_stage.commerce_v3.id
}

