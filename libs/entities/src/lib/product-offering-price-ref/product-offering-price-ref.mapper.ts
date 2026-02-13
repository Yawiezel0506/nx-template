import { Injectable } from '@nestjs/common';

import { ProductOfferingPriceRef as ProductOfferingPriceRefDTO } from '@commerce/dtos';

import { ProductOfferingPriceRef } from './product-offering-price-ref.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class ProductOfferingPriceRefMapper extends BaseTmfMapper<
  ProductOfferingPriceRef,
  ProductOfferingPriceRefDTO
> {
  toDTO(doc: ProductOfferingPriceRef): ProductOfferingPriceRefDTO {
    const dto: ProductOfferingPriceRefDTO = {
      id: doc.id,
    };

    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc['@referredType']) {
      dto['@referredType'] = doc['@referredType'];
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
