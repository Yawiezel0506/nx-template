import { Provider, Type } from '@nestjs/common';

import {
  IRequestPayloadValidator,
  IRequestContextValidator,
} from '../interfaces/business-validator.interface';
import {
  REQUEST_PAYLOAD_VALIDATORS as REQUEST_PAYLOAD_VALIDATORS_TOKEN,
  REQUEST_CONTEXT_VALIDATORS as REQUEST_CONTEXT_VALIDATORS_TOKEN,
} from '../tokens/validators.token';

/**
 * Creates a factory provider for request payload validators
 * @param validators - Array of validator classes
 * @returns Provider that injects all validators and returns them as an array
 */
export const createRequestPayloadValidatorsProvider = <T>(
  validators: Type<IRequestPayloadValidator<T>>[],
): Provider => {
  return {
    provide: REQUEST_PAYLOAD_VALIDATORS_TOKEN,
    useFactory: (
      ...instances: IRequestPayloadValidator<T>[]
    ): IRequestPayloadValidator<T>[] => {
      return instances;
    },
    inject: validators,
  };
};

/**
 * Creates a factory provider for request context validators
 * @param validators - Array of validator classes
 * @returns Provider that injects all validators and returns them as an array
 */
export const createRequestContextValidatorsProvider = (
  validators: Type<IRequestContextValidator>[],
): Provider => {
  return {
    provide: REQUEST_CONTEXT_VALIDATORS_TOKEN,
    useFactory: (
      ...instances: IRequestContextValidator[]
    ): IRequestContextValidator[] => {
      return instances;
    },
    inject: validators,
  };
};
