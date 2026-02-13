import { Injectable } from '@nestjs/common';

import { AgreementRef as AgreementRefDTO } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

import { AgreementRef } from '../../../db/schemas';

@Injectable()
export class AgreementRefMapper extends BaseTmfMapper<
  AgreementRef,
  AgreementRefDTO
> {
  toDTO(doc: AgreementRef): AgreementRefDTO {
    const dto: AgreementRefDTO = {
      id: doc.id,
    };

    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc['@referredType']) {
      dto['@referredType'] = doc['@referredType'];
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
