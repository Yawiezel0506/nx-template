import { Injectable } from '@nestjs/common';

import { CancelProductOrder } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

@Injectable()
export class CancelProductOrderMapper extends BaseTmfMapper<
  CancelProductOrder,
  CancelProductOrder
> {
  toDTO(doc: CancelProductOrder): CancelProductOrder {
    // CancelProductOrder is stored in-memory (not in DB), so this is a pass-through mapper
    // Use safeClone to ensure we return a clean copy
    return this.safeClone(doc);
  }
}
