import { Injectable } from '@nestjs/common';

import { BaseReferenceWithReferredType } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

import { BaseReference } from '../../../db';

@Injectable()
export class BaseReferenceMapper extends BaseTmfMapper<
  BaseReference,
  BaseReferenceWithReferredType
> {
  toDTO(doc: BaseReference): BaseReferenceWithReferredType {
    const dto: BaseReferenceWithReferredType = {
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
