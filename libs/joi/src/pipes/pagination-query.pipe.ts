import { Injectable, PipeTransform } from '@nestjs/common';

import * as Joi from 'joi';

import { validateJoi } from '../utils/joi-validation.util';

@Injectable()
export class OffsetQueryPipe implements PipeTransform {
  private readonly schema = Joi.number().integer().min(0).default(0).optional();

  transform(value: unknown): number | undefined {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }

    return validateJoi<number | undefined>(this.schema, value, 'offset');
  }
}

@Injectable()
export class LimitQueryPipe implements PipeTransform {
  private readonly schema = Joi.number()
    .integer()
    .min(1)
    .max(100)
    .default(10)
    .optional();

  transform(value: unknown): number {
    // Apply Joi validation which will use default(10) if value is missing
    return validateJoi<number>(this.schema, value, 'limit') ?? 10;
  }
}

@Injectable()
export class PaginationQueryPipe extends OffsetQueryPipe {
  constructor() {
    super();
  }
}
