import { Injectable } from '@nestjs/common';

import { PriceAlteration as PriceAlterationDTO } from '@commerce/dtos';

import { PriceAlteration } from './price-alteration.schema';
import { BaseTmfMapper } from '../base';
import { PriceMapper } from '../price';
import { ProductOfferingPriceRefMapper } from '../product-offering-price-ref';

@Injectable()
export class PriceAlterationMapper extends BaseTmfMapper<
  PriceAlteration,
  PriceAlterationDTO
> {
  constructor(
    private readonly priceMapper: PriceMapper,
    private readonly productOfferingPriceRefMapper: ProductOfferingPriceRefMapper,
  ) {
    super();
  }

  toDTO(doc: PriceAlteration): PriceAlterationDTO {
    const dto: PriceAlterationDTO = {
      priceType: doc.priceType,
      price: this.priceMapper.toDTO(doc.price),
    };

    if (doc.applicationDuration !== undefined) {
      dto.applicationDuration = doc.applicationDuration;
    }
    if (doc.description) {
      dto.description = doc.description;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.priority !== undefined) {
      dto.priority = doc.priority;
    }
    if (doc.recurringChargePeriod) {
      dto.recurringChargePeriod = doc.recurringChargePeriod;
    }
    if (doc.unitOfMeasure) {
      dto.unitOfMeasure = doc.unitOfMeasure;
    }
    if (doc.productOfferingPrice) {
      dto.productOfferingPrice = this.productOfferingPriceRefMapper.toDTO(
        doc.productOfferingPrice,
      );
    }
    if (doc['@baseType']) {
      dto['@baseType'] = doc['@baseType'];
    }
    if (doc['@schemaLocation']) {
      dto['@schemaLocation'] = doc['@schemaLocation'];
    }
    if (doc['@type']) {
      dto['@type'] = doc['@type'];
    }

    return dto;
  }
}
