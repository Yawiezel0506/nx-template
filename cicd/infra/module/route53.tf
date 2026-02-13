resource "aws_route53_record" "commerce_v3" {
  zone_id = data.aws_route53_zone.dbs.zone_id
  name    = local.commerce_v3_domain_name
  type    = "A"

  alias {
    name                   = aws_apigatewayv2_domain_name.commerce_v3.domain_name_configuration[0].target_domain_name
    zone_id                = aws_apigatewayv2_domain_name.commerce_v3.domain_name_configuration[0].hosted_zone_id
    evaluate_target_health = false
  }
}
