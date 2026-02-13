import { Injectable } from '@nestjs/common';

import { AgreementItemRef as AgreementItemRefDTO } from '@commerce/dtos';

import { AgreementItemRef } from './agreement-item-ref.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class AgreementItemRefMapper extends BaseTmfMapper<
  AgreementItemRef,
  AgreementItemRefDTO
> {
  toDTO(doc: AgreementItemRef): AgreementItemRefDTO {
    const dto: AgreementItemRefDTO = {
      id: doc.id,
    };

    if (doc.agreementItemId) {
      dto.agreementItemId = doc.agreementItemId;
    }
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
