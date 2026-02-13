import { PipeTransform, Injectable } from '@nestjs/common';

import { ShoppingCart } from '@commerce/dtos';
import { createLogger } from '@commerce/logger';

@Injectable()
export class ShoppingCartReadBusinessValidationPipe implements PipeTransform<
  ShoppingCart,
  ShoppingCart
> {
  private readonly logger = createLogger(
    ShoppingCartReadBusinessValidationPipe.name,
  );

  transform(value: ShoppingCart): ShoppingCart {
    this.logger.debug(
      'ShoppingCartReadBusinessValidationPipe: No business validators implemented yet',
    );
    return value;
  }
}
