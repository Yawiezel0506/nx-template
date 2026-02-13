import { Injectable } from '@nestjs/common';

import { CartItemRelationship as CartItemRelationshipDTO } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

import { CartItemRelationship } from '../../../db/schemas';

@Injectable()
export class CartItemRelationshipMapper extends BaseTmfMapper<
  CartItemRelationship,
  CartItemRelationshipDTO
> {
  toDTO(doc: CartItemRelationship): CartItemRelationshipDTO {
    const dto: CartItemRelationshipDTO = {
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
