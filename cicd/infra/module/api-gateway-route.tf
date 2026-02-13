locals {
  # Methods mapping for CRUD routes
  mapping = [
    { path = "/{proxy+}", methods = ["POST", "GET", "PATCH", "DELETE", "HEAD"] }
  ]

  methods_tuple = flatten([
    for mapping in local.mapping : [
      for method in mapping.methods : {
        route_key = "${method} ${mapping.path}"
      }
    ]
  ])

  methods_map = {
    for obj in local.methods_tuple : "${obj.route_key}" => obj
  }
}

resource "aws_apigatewayv2_route" "commerce_3" {
  for_each = local.methods_map

  api_id             = aws_apigatewayv2_api.commerce_v3.id
  route_key          = each.value.route_key
  target             = "integrations/${aws_apigatewayv2_integration.commerce_v3.id}"
  authorization_type = "NONE"

  depends_on = [
    aws_apigatewayv2_integration.commerce_v3
  ]
}