import { PipeTransform, Injectable } from '@nestjs/common';

import { CancelProductOrder } from '@commerce/dtos';
import { createLogger } from '@commerce/logger';

@Injectable()
export class CancelProductOrderReadBusinessValidationPipe implements PipeTransform<
  CancelProductOrder,
  CancelProductOrder
> {
  private readonly logger = createLogger(
    CancelProductOrderReadBusinessValidationPipe.name,
  );

  transform(value: CancelProductOrder): CancelProductOrder {
    this.logger.debug(
      'CancelProductOrderReadBusinessValidationPipe: No business validators implemented yet',
    );
    return value;
  }
}
