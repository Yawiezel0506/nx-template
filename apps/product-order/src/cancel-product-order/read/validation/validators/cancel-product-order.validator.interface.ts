import type { CancelProductOrder } from '@commerce/dtos';

export interface ICancelProductOrderValidator {
  validate(cancelProductOrder: CancelProductOrder): void;
}
