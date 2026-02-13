import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ProductSpecificationClient } from '@commerce/connectX-gateway';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

import { ShoppingCart } from '../../../shopping-cart/db';

@Injectable()
export class ProductSpecificationExistenceValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productSpecificationClient: ProductSpecificationClient,
  ) {
    this.logger = createLogger(
      ProductSpecificationExistenceValidatorService.name,
    );
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem?.length) return;

    const uniqueIds = new Set<string>();
    const uniqueHrefs = new Set<string>();

    requestPayload.cartItem.forEach((item) => {
      const specRef = item.product?.productSpecification;
      if (specRef?.id) uniqueIds.add(specRef.id);
      if (specRef?.href) uniqueHrefs.add(specRef.href);
    });

    const authContext = requestContext.getAuthContext();
    const promises = [
      ...Array.from(uniqueIds).map((id) => this.validateById(authContext, id)),
      ...Array.from(uniqueHrefs).map((href) =>
        this.validateByHref(authContext, href),
      ),
    ];

    await Promise.all(promises);
  }

  private async validateById(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<void> {
    try {
      await this.productSpecificationClient.getProductSpecificationById(
        authContext,
        id,
      );
    } catch (error) {
      handleValidationError(error, 'product-specification', id);
    }
  }

  private async validateByHref(
    authContext: BaseAuthContext,
    href: string,
  ): Promise<void> {
    try {
      await this.productSpecificationClient.getProductSpecificationByHref(
        authContext,
        href,
      );
    } catch (error) {
      handleValidationError(error, 'product-specification', href);
    }
  }
}
