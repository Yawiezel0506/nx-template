import type { CancelProductOrder_Create } from '@commerce/dtos';

export interface ICancelProductOrderCreateValidator {
  validate(cancelProductOrder: CancelProductOrder_Create): void;
}
