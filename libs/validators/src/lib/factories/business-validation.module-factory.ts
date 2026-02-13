import { DynamicModule, Type } from '@nestjs/common';

import {
  IRequestPayloadValidator,
  IRequestContextValidator,
} from '../interfaces/business-validator.interface';
import { BusinessValidationService } from '../services/business-validation.service';
import {
  createRequestPayloadValidatorsProvider,
  createRequestContextValidatorsProvider,
} from '../utils/validation-providers.util';
import { ValidatorsModule } from '../validators.module';

export interface BusinessValidationModuleConfig<T> {
  /**
   * Request payload type (e.g., ShoppingCart, ProductOrder)
   * Used for type safety - not used at runtime
   */
  requestPayloadType: Type<T>;
  /**
   * Array of request payload validator classes
   * These validators require both request context and request payload
   */
  requestPayloadValidators: Type<IRequestPayloadValidator<T>>[];
  /**
   * Array of request context validator classes
   * These validators only require request context (no request payload)
   * Each app decides which request context validators to use
   */
  requestContextValidators: Type<IRequestContextValidator>[];
  /**
   * Modules required by validators
   * Each app must specify which modules its validators need
   * Can include gateway modules or any other modules required by validators
   */
  modules: Type[];
}

/**
 * Creates a complete BusinessValidationModule with all providers configured
 * @param config - Configuration object with request payload type and validator lists
 * @returns DynamicModule ready to be imported
 */
export const createBusinessValidationModule = <T>(
  config: BusinessValidationModuleConfig<T>,
): DynamicModule => {
  const { requestPayloadValidators, requestContextValidators, modules } =
    config;

  // Create providers for validators
  const requestPayloadValidatorsProvider =
    createRequestPayloadValidatorsProvider(requestPayloadValidators);
  const requestContextValidatorsProvider =
    createRequestContextValidatorsProvider(requestContextValidators);

  return {
    module: class BusinessValidationModule {},
    providers: [
      // Register all validator services individually
      ...requestPayloadValidators,
      ...requestContextValidators,
      // Register factory providers
      requestPayloadValidatorsProvider,
      requestContextValidatorsProvider,
      // Register validation service
      BusinessValidationService,
    ],
    imports: [...modules, ValidatorsModule],
    exports: [BusinessValidationService],
  };
};
