import { Injectable } from '@nestjs/common';

import { ContactMedium as ContactMediumDTO } from '@commerce/dtos';
import { BaseTmfMapper, TimePeriodMapper } from '@commerce/entities';

import { MediumCharacteristicMapper } from './medium-characteristic.mapper';
import { ContactMedium } from '../../../db/schemas';

@Injectable()
export class ContactMediumMapper extends BaseTmfMapper<
  ContactMedium,
  ContactMediumDTO
> {
  constructor(
    private readonly mediumCharacteristicMapper: MediumCharacteristicMapper,
    private readonly timePeriodMapper: TimePeriodMapper,
  ) {
    super();
  }

  toDTO(doc: ContactMedium): ContactMediumDTO {
    const dto: ContactMediumDTO = {};

    if (doc.mediumType) {
      dto.mediumType = doc.mediumType;
    }
    if (doc.preferred !== undefined) {
      dto.preferred = doc.preferred;
    }
    if (doc.characteristic) {
      dto.characteristic = this.mediumCharacteristicMapper.toDTO(
        doc.characteristic,
      );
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
