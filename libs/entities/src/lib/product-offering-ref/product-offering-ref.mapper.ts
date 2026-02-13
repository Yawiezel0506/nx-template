import { Injectable } from '@nestjs/common';

import { ProductOfferingRef as ProductOfferingRefDTO } from '@commerce/dtos';

import { ProductOfferingRef } from './product-offering-ref.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class ProductOfferingRefMapper extends BaseTmfMapper<
  ProductOfferingRef,
  ProductOfferingRefDTO
> {
  toDTO(doc: ProductOfferingRef): ProductOfferingRefDTO {
    const dto: ProductOfferingRefDTO = {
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
