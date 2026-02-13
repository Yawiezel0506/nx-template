import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ResourceClient } from '@commerce/connectX-gateway';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

import { ShoppingCart } from '../../../shopping-cart/db';

@Injectable()
export class ResourceExistenceValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  private readonly logger: CommerceLogger;

  constructor(private readonly resourceClient: ResourceClient) {
    this.logger = createLogger(ResourceExistenceValidatorService.name);
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem?.length) return;

    const uniqueIds = new Set<string>();

    requestPayload.cartItem.forEach((item) => {
      const realizingResources = item.product?.realizingResource;

      if (realizingResources?.length) {
        realizingResources.forEach((resourceRef) => {
          if (resourceRef.id) {
            uniqueIds.add(resourceRef.id);
          }
        });
      }
    });

    const authContext = requestContext.getAuthContext();
    const promises = Array.from(uniqueIds).map((id) =>
      this.validateResource(authContext, id),
    );

    await Promise.all(promises);
  }

  private async validateResource(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<void> {
    try {
      await this.resourceClient.getResourceById(authContext, id);
    } catch (error) {
      handleValidationError(error, 'resource', id);
    }
  }
}
