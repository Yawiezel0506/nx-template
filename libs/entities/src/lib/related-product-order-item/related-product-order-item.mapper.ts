import { Injectable } from '@nestjs/common';

import { RelatedProductOrderItem as RelatedProductOrderItemDTO } from '@commerce/dtos';

import { RelatedProductOrderItem } from './related-product-order-item.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class RelatedProductOrderItemMapper extends BaseTmfMapper<
  RelatedProductOrderItem,
  RelatedProductOrderItemDTO
> {
  toDTO(doc: RelatedProductOrderItem): RelatedProductOrderItemDTO {
    const dto: RelatedProductOrderItemDTO = {
      orderItemId: doc.orderItemId,
      productOrderId: doc.productOrderId,
    };

    if (doc.orderItemAction) {
      dto.orderItemAction = doc.orderItemAction;
    }
    if (doc.productOrderHref) {
      dto.productOrderHref = doc.productOrderHref;
    }
    if (doc.role) {
      dto.role = doc.role;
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
