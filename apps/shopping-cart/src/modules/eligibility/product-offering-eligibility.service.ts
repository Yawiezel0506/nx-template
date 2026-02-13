import { Injectable } from '@nestjs/common';

import { AuthContext } from '@commerce/auth';
import { ProductOfferingQualificationClient } from '@commerce/connectX-gateway';
import { ProductOfferingQualification } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';

import { EligibilityException } from './eligibility.exception';
import { ShoppingCart as ShoppingCartDomain } from '../../shopping-cart/db';
import { ShoppingCartToPoqMapper } from '../../shopping-cart/mappers/shopping-cart-to-poq.mapper';

@Injectable()
export class ProductOfferingEligibilityService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly poqClient: ProductOfferingQualificationClient,
    private readonly mapper: ShoppingCartToPoqMapper,
  ) {
    this.logger = createLogger(ProductOfferingEligibilityService.name);
  }

  async checkProductOfferingEligibility(
    cart: ShoppingCartDomain,
    cxReqContext: CXReqContext,
  ): Promise<void> {
    if (!cart.cartItem || cart.cartItem.length === 0) {
      this.logger.info('Skipping eligibility check - cart has no items', {
        tenantId: cxReqContext.getTenantId(),
      });
      return;
    }

    this.logger.info('Starting product offering eligibility check', {
      tenantId: cxReqContext.getTenantId(),
      cartItemCount: cart.cartItem.length,
    });

    // ShoppingCart type works for both plain objects and Mongoose documents
    // Mongoose documents can be used directly - they're JavaScript objects
    const poqRequest = this.mapper.map(cart, cxReqContext);
    const response = await this.poqClient.createProductOfferingQualification(
      poqRequest,
      cxReqContext.getAuthContext(),
    );

    this.handleResult(response, cxReqContext.getAuthContext());
  }

  private handleResult(
    response: ProductOfferingQualification,
    authContext: AuthContext,
  ): void {
    if (response.qualificationResult !== 'qualified') {
      const notEligibleReasons = this.extractNotEligibleReasons(response);
      this.logger.info('Product offering eligibility check failed', {
        tenantId: authContext.tenantId,
        qualificationResult: response.qualificationResult,
        unqualifiedItemCount: notEligibleReasons.length,
      });
      throw new EligibilityException(
        'Product offering eligibility check failed',
        notEligibleReasons,
      );
    }

    this.logger.info(
      'Product offering eligibility check completed successfully',
      {
        tenantId: authContext.tenantId,
        qualificationResult: response.qualificationResult,
      },
    );
  }

  private extractNotEligibleReasons(
    response: ProductOfferingQualification,
  ): Array<{
    code?: string;
    label?: string;
  }> {
    const reasons: Array<{
      code?: string;
      label?: string;
    }> = [];

    if (!response.productOfferingQualificationItem) {
      return reasons;
    }

    for (const item of response.productOfferingQualificationItem) {
      if (item.qualificationItemResult !== 'qualified') {
        if (item.eligibilityUnavailabilityReason) {
          for (const unavailabilityReason of item.eligibilityUnavailabilityReason) {
            reasons.push({
              code: unavailabilityReason.code,
              label: unavailabilityReason.label,
            });
          }
        }
      }
    }

    return reasons;
  }
}
