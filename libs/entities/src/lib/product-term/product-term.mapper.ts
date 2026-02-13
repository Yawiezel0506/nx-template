import { Injectable } from '@nestjs/common';

import { ProductTerm as ProductTermDTO } from '@commerce/dtos';

import { ProductTerm } from './product-term.schema';
import { BaseTmfMapper } from '../base';
import { QuantityMapper } from '../quantity';
import { TimePeriodMapper } from '../time-period';

@Injectable()
export class ProductTermMapper extends BaseTmfMapper<
  ProductTerm,
  ProductTermDTO
> {
  constructor(
    private readonly quantityMapper: QuantityMapper,
    private readonly timePeriodMapper: TimePeriodMapper,
  ) {
    super();
  }

  toDTO(doc: ProductTerm): ProductTermDTO {
    const dto: ProductTermDTO = {};

    if (doc.description) {
      dto.description = doc.description;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.duration) {
      dto.duration = this.quantityMapper.toDTO(doc.duration);
    }
    if (doc.validFor) {
      dto.validFor = this.timePeriodMapper.toDTO(doc.validFor);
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
