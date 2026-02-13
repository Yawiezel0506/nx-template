import { Injectable } from '@nestjs/common';

import { BillingAccountRef as BillingAccountRefDTO } from '@commerce/dtos';

import { BillingAccountRef } from './billing-account-ref.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class BillingAccountRefMapper extends BaseTmfMapper<
  BillingAccountRef,
  BillingAccountRefDTO
> {
  toDTO(doc: BillingAccountRef): BillingAccountRefDTO {
    const dto: BillingAccountRefDTO = {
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
