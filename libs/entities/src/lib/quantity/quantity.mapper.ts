import { Injectable } from '@nestjs/common';

import { Quantity as QuantityDTO } from '@commerce/dtos';

import { Quantity } from './quantity.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class QuantityMapper extends BaseTmfMapper<Quantity, QuantityDTO> {
  toDTO(doc: Quantity): QuantityDTO {
    const dto: QuantityDTO = {};

    if (doc.amount !== undefined) {
      dto.amount = doc.amount;
    }
    if (doc.units) {
      dto.units = doc.units;
    }

    return dto;
  }
}
