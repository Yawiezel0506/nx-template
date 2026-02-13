
resource "aws_lb_listener_rule" "commerce_v3_shopping_cart" {
  listener_arn = data.aws_lb_listener.commerce.arn
  priority     = 300

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.commerce_v3_shopping_cart.arn
  }

  condition {
    path_pattern {
      values = ["/commerce/shoppingCart*"]
    }
  }
}

resource "aws_lb_listener_rule" "commerce_v3_product_order" {
  listener_arn = data.aws_lb_listener.commerce.arn
  priority     = 301

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.commerce_v3_product_order.arn
  }

  condition {
    path_pattern {
      values = ["/commerce/productOrder*"]
    }
  }
}

resource "aws_lb_listener_rule" "commerce_v3_central" {
  listener_arn = data.aws_lb_listener.commerce.arn
  priority     = 302

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.commerce_v3_central.arn
  }

  condition {
    path_pattern {
      values = ["/commerce/central*"]
    }
  }
}
