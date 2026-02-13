import { Injectable } from '@nestjs/common';

import { ProductOrderItemRelationship as ProductOrderItemRelationshipDTO } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

import { ProductOrderItemRelationship } from '../../../db';

@Injectable()
export class ProductOrderItemRelationshipMapper extends BaseTmfMapper<
  ProductOrderItemRelationship,
  ProductOrderItemRelationshipDTO
> {
  toDTO(doc: ProductOrderItemRelationship): ProductOrderItemRelationshipDTO {
    const dto: ProductOrderItemRelationshipDTO = {
      id: doc.id,
      relationshipType: doc.relationshipType,
    };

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
