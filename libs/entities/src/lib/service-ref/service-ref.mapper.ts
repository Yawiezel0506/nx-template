import { Injectable } from '@nestjs/common';

import { ServiceRef as ServiceRefDTO } from '@commerce/dtos';

import { ServiceRef } from './service-ref.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class ServiceRefMapper extends BaseTmfMapper<ServiceRef, ServiceRefDTO> {
  toDTO(doc: ServiceRef): ServiceRefDTO {
    const dto: ServiceRefDTO = {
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
