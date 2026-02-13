import { PipeTransform, Injectable } from '@nestjs/common';

import { createLogger } from '@commerce/logger';

@Injectable()
export class ShoppingCartDeleteBusinessValidationPipe implements PipeTransform<
  string,
  string
> {
  private readonly logger = createLogger(
    ShoppingCartDeleteBusinessValidationPipe.name,
  );

  transform(value: string): string {
    this.logger.debug(
      'ShoppingCartDeleteBusinessValidationPipe: No business validators implemented yet',
    );
    return value;
  }
}
