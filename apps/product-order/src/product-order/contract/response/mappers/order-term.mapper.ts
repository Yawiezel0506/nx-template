import { Injectable } from '@nestjs/common';

import { OrderTerm as OrderTermDTO } from '@commerce/dtos';
import { BaseTmfMapper, QuantityMapper } from '@commerce/entities';

import { OrderTerm } from '../../../db';

@Injectable()
export class OrderTermMapper extends BaseTmfMapper<OrderTerm, OrderTermDTO> {
  constructor(private readonly quantityMapper: QuantityMapper) {
    super();
  }

  toDTO(doc: OrderTerm): OrderTermDTO {
    const dto: OrderTermDTO = {};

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
