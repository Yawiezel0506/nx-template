import {
  EnrichedProductOfferingPrice,
  ProductSpecificationCharacteristicValueUse,
} from '@commerce/dtos';

export class EvaluatedPop {
  pop: EnrichedProductOfferingPrice;
  outputCharacteristic: ProductSpecificationCharacteristicValueUse[];
}
