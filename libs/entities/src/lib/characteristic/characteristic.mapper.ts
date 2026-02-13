import { Injectable } from '@nestjs/common';

import { Characteristic as CharacteristicDTO } from '@commerce/dtos';

import { Characteristic } from './characteristic.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class CharacteristicMapper extends BaseTmfMapper<
  Characteristic,
  CharacteristicDTO
> {
  toDTO(doc: Characteristic): CharacteristicDTO {
    const dto: CharacteristicDTO = {
      name: doc.name,
      value: this.safeClone(doc.value),
    };

    if (doc.valueType) {
      dto.valueType = doc.valueType;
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
