import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ResourceClient } from '@commerce/connectX-gateway';
import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

@Injectable()
export class ResourceExistenceValidatorService implements IRequestPayloadValidator<ProductOrder> {
  private readonly logger: CommerceLogger;

  constructor(private readonly resourceClient: ResourceClient) {
    this.logger = createLogger(ResourceExistenceValidatorService.name);
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ProductOrder,
  ): Promise<void> {
    if (!requestPayload.productOrderItem?.length) return;

    const uniqueIds = new Set<string>();

    const extractResources = (items: ProductOrderItem[]): void => {
      items.forEach((item) => {
        const realizingResources = item.product?.realizingResource;

        if (realizingResources?.length) {
          realizingResources.forEach((resourceRef) => {
            if (resourceRef.id) {
              uniqueIds.add(resourceRef.id);
            }
          });
        }

        if (item.productOrderItem?.length) {
          extractResources(item.productOrderItem);
        }
      });
    };

    extractResources(requestPayload.productOrderItem);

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
