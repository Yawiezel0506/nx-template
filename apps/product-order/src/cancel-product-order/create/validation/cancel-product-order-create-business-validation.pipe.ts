import { PipeTransform, Injectable } from '@nestjs/common';

import { CancelProductOrder_Create } from '@commerce/dtos';
import { createLogger } from '@commerce/logger';

@Injectable()
export class CancelProductOrderCreateBusinessValidationPipe implements PipeTransform<
  CancelProductOrder_Create,
  CancelProductOrder_Create
> {
  private readonly logger = createLogger(
    CancelProductOrderCreateBusinessValidationPipe.name,
  );

  transform(value: CancelProductOrder_Create): CancelProductOrder_Create {
    this.logger.debug(
      'CancelProductOrderCreateBusinessValidationPipe: No business validators implemented yet',
    );
    return value;
  }
}
