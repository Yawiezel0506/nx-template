import {
  BadRequestException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';

import { AuthContext } from '@commerce/auth';
import { ExitPointClient } from '@commerce/connectX-gateway';
import { CallbackType, ExitPointInvokeResponse } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { ShoppingCart } from '../../shopping-cart/db';
import { ShoppingCartToExitPointRequestMapper } from '../../shopping-cart/mappers/shopping-cart-to-exit-point-request.mapper';

/**
 * Service for handling external validation of shopping cart operations via exit points
 */
@Injectable()
export class ExternalValidationService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly mapper: ShoppingCartToExitPointRequestMapper,
    private readonly exitPointClient: ExitPointClient,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  /**
   * Validates a shopping cart creation request via exit point
   * @param cart - Shopping cart create payload
   * @param requestContext - Request context information containing caller and tenant details
   * @returns Exit point invoke response
   */
  async validateShoppingCart(
    cart: ShoppingCart,
    requestContext: AuthContext,
  ): Promise<void> {
    this.logger.info(
      'Triggering external validation for shopping cart via exit point',
      {
        tenantId: requestContext.tenantId,
      },
    );

    const exitPointRequest = this.mapper.map(cart, requestContext);

    const response = await this.exitPointClient.invokeExitPoint(
      exitPointRequest,
      requestContext,
    );

    this.logger.debug('Exit point validation completed', {
      tenantId: requestContext.tenantId,
      isExitPointDefined: response.isExitPointDefined,
    });
    this.handleResponse(response);
  }

  private handleResponse(response: ExitPointInvokeResponse): void {
    const callbackType = CallbackType.SHOPPING_CART_VALIDATION;
    if (!response.isExitPointDefined) {
      this.logger.info('No exit-point is defined for callbackType', {
        callbackType,
      });
      return;
    }

    const { httpStatus, message } = response.endpointInvokeResult!;

    this.logger.info(
      `An exit-point is defined for callbackType: ${callbackType} , invocation result:`,
      {
        httpStatus,
        message,
      },
    );

    if (httpStatus < HttpStatus.BAD_REQUEST) return;

    const formattedCallbackType = this.getFormattedCallbackType();

    if (httpStatus === HttpStatus.BAD_REQUEST) {
      throw new BadRequestException(
        `The external ${formattedCallbackType} failed due to : ${
          message ?? 'unknown validation issue with the shopping-cart'
        }`,
      );
    }
    throw new InternalServerErrorException(
      `Internal server error occurred during invocation of external ${formattedCallbackType}`,
    );
  }

  private getFormattedCallbackType(): string {
    return (
      CallbackType.SHOPPING_CART_VALIDATION
        // Insert space before capital letters
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        // Ensure single spacing and trim
        .trim()
        // Convert the entire result to lowercase if desired
        .toLowerCase()
    );
  }
}
