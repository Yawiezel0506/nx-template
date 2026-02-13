import { Injectable } from '@nestjs/common';

import { Money as MoneyDTO } from '@commerce/dtos';

import { Money } from './money.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class MoneyMapper extends BaseTmfMapper<Money, MoneyDTO> {
  toDTO(doc: Money): MoneyDTO {
    const dto: MoneyDTO = {};

    if (doc.unit) {
      dto.unit = doc.unit;
    }
    if (doc.value !== undefined) {
      dto.value = doc.value;
    }

    return dto;
  }
}
