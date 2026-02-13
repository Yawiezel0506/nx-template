import { Injectable } from '@nestjs/common';

import { ResourceRef as ResourceRefDTO } from '@commerce/dtos';

import { ResourceRef } from './resource-ref.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class ResourceRefMapper extends BaseTmfMapper<
  ResourceRef,
  ResourceRefDTO
> {
  toDTO(doc: ResourceRef): ResourceRefDTO {
    const dto: ResourceRefDTO = {
      id: doc.id,
    };

    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.value) {
      dto.value = doc.value;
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
