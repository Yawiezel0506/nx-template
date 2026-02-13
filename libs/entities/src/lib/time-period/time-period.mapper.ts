import { Injectable } from '@nestjs/common';

import { TimePeriod as TimePeriodDTO } from '@commerce/dtos';

import { TimePeriod } from './time-period.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class TimePeriodMapper extends BaseTmfMapper<TimePeriod, TimePeriodDTO> {
  toDTO(doc: TimePeriod): TimePeriodDTO {
    const dto: TimePeriodDTO = {};

    if (doc.endDateTime) {
      dto.endDateTime = doc.endDateTime;
    }
    if (doc.startDateTime) {
      dto.startDateTime = doc.startDateTime;
    }

    return dto;
  }
}
