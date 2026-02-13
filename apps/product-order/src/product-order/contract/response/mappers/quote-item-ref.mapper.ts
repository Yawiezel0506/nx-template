import { Injectable } from '@nestjs/common';

import { QuoteItemRef as QuoteItemRefDTO } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

import { QuoteItemRef } from '../../../db';

@Injectable()
export class QuoteItemRefMapper extends BaseTmfMapper<
  QuoteItemRef,
  QuoteItemRefDTO
> {
  toDTO(doc: QuoteItemRef): QuoteItemRefDTO {
    const dto: QuoteItemRefDTO = {
      id: doc.id,
      quoteId: doc.quoteId,
    };

    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.quoteHref) {
      dto.quoteHref = doc.quoteHref;
    }
    if (doc.quoteName) {
      dto.quoteName = doc.quoteName;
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
