import { Injectable } from '@nestjs/common';

import { CartTerm as CartTermDTO } from '@commerce/dtos';
import { BaseTmfMapper, QuantityMapper } from '@commerce/entities';

import { CartTerm } from '../../../db/schemas';

@Injectable()
export class CartTermMapper extends BaseTmfMapper<CartTerm, CartTermDTO> {
  constructor(private readonly quantityMapper: QuantityMapper) {
    super();
  }

  toDTO(doc: CartTerm): CartTermDTO {
    const dto: CartTermDTO = {};

    if (doc.description) {
      dto.description = doc.description;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.duration) {
      dto.duration = this.quantityMapper.toDTO(doc.duration);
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
