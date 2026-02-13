import { Inject, Injectable } from '@nestjs/common';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { PerformanceUtil } from '@commerce/tools';

import {
  IRequestPayloadValidator,
  IRequestContextValidator,
} from '../interfaces/business-validator.interface';
import {
  REQUEST_PAYLOAD_VALIDATORS,
  REQUEST_CONTEXT_VALIDATORS,
} from '../tokens/validators.token';

/**
 * Generic business validation service that orchestrates both request context and request payload validators
 * @template T - The entity type being validated (e.g., ShoppingCart, ProductOrder)
 */
@Injectable()
export class BusinessValidationService<T = unknown> {
  private readonly logger: CommerceLogger;
  private readonly requestPayloadValidators: IRequestPayloadValidator<T>[];
  private readonly requestContextValidators: IRequestContextValidator[];

  constructor(
    @Inject(REQUEST_PAYLOAD_VALIDATORS)
    requestPayloadValidators: IRequestPayloadValidator<T>[],
    @Inject(REQUEST_CONTEXT_VALIDATORS)
    requestContextValidators: IRequestContextValidator[],
  ) {
    this.logger = createLogger(BusinessValidationService.name);
    this.requestPayloadValidators = requestPayloadValidators;
    this.requestContextValidators = requestContextValidators;
    this.logger.debug(
      `Initialized with ${this.requestContextValidators.length} request context validator(s) and ${this.requestPayloadValidators.length} request payload validator(s)`,
    );
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: T,
  ): Promise<void> {
    // Run request context validators first (e.g., ChannelValidator)
    this.logger.debug('Starting request context validation chain', {
      tenantId: requestContext.getAuthContext().tenantId,
      validatorsCount: this.requestContextValidators.length,
    });

    await Promise.all(
      this.requestContextValidators.map(async (validator) => {
        const validatorName = validator.constructor.name;
        this.logger.debug(
          `Running request context validator: ${validatorName}`,
        );
        const mark = PerformanceUtil.mark();
        await validator.validate(requestContext);
        this.logger.debug(
          `Request context validator completed: ${validatorName}`,
          {
            durationMs: PerformanceUtil.msFrom(mark),
          },
        );
      }),
    );

    // Then run request payload validators
    this.logger.debug('Starting request payload validation chain', {
      tenantId: requestContext.getAuthContext().tenantId,
      entityId: (requestPayload as { id?: string })?.id,
      validatorsCount: this.requestPayloadValidators.length,
    });

    await Promise.all(
      this.requestPayloadValidators.map(async (validator) => {
        const validatorName = validator.constructor.name;
        this.logger.debug(
          `Running request payload validator: ${validatorName}`,
        );
        const mark = PerformanceUtil.mark();
        await validator.validate(requestContext, requestPayload);
        this.logger.debug(
          `Request payload validator completed: ${validatorName}`,
          {
            durationMs: PerformanceUtil.msFrom(mark),
          },
        );
      }),
    );

    this.logger.debug('Validation chain completed');
  }
}
