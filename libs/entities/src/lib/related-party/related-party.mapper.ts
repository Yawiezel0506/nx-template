import { Injectable } from '@nestjs/common';

import { RelatedParty as RelatedPartyDTO } from '@commerce/dtos';

import { RelatedParty } from './related-party.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class RelatedPartyMapper extends BaseTmfMapper<
  RelatedParty,
  RelatedPartyDTO
> {
  toDTO(doc: RelatedParty): RelatedPartyDTO {
    const dto: RelatedPartyDTO = {
      id: doc.id,
      '@referredType': doc['@referredType'],
    };

    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.role) {
      dto.role = doc.role;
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
