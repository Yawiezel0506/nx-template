import { Injectable } from '@nestjs/common';

import { ProductOfferingQualificationItemRef as ProductOfferingQualificationItemRefDTO } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

import { ProductOfferingQualificationItemRef } from '../../../db';

@Injectable()
export class ProductOfferingQualificationItemRefMapper extends BaseTmfMapper<
  ProductOfferingQualificationItemRef,
  ProductOfferingQualificationItemRefDTO
> {
  toDTO(
    doc: ProductOfferingQualificationItemRef,
  ): ProductOfferingQualificationItemRefDTO {
    const dto: ProductOfferingQualificationItemRefDTO = {
      id: doc.id,
      productOfferingQualificationId: doc.productOfferingQualificationId,
    };

    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.productOfferingQualificationHref) {
      dto.productOfferingQualificationHref =
        doc.productOfferingQualificationHref;
    }
    if (doc.productOfferingQualificationName) {
      dto.productOfferingQualificationName =
        doc.productOfferingQualificationName;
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
