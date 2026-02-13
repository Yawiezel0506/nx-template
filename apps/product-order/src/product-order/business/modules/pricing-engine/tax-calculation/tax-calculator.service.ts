import { BadRequestException, Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { TaxEngineClient } from '@commerce/connectX-gateway';
import { TaxStatus } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { requireEnvVariable } from '@commerce/tools';

import { TaxAddressExtractorService } from './tax-address-extractor.service';
import { TaxGatewayPriceConverterService } from './tax-gateway-price-converter.service';
import { TaxPriceExtractorService } from './tax-price-extractor.service';
import { ProductOrder } from '../../../../db';

@Injectable()
export class TaxCalculatorService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly taxEngineClient: TaxEngineClient,
    private readonly taxPriceExtractor: TaxPriceExtractorService,
    private readonly taxGatewayPriceConverter: TaxGatewayPriceConverterService,
    private readonly taxAddressExtractor: TaxAddressExtractorService,
  ) {
    this.logger = createLogger(TaxCalculatorService.name);
  }

  /**
   * Calculates tax for all itemPrices in the order.
   * Mutates the order in place with calculated tax information.
   */
  async calculateTax(
    productOrder: ProductOrder,
    authContext: BaseAuthContext,
    status: TaxStatus = TaxStatus.QUOTE,
  ): Promise<void> {
    if (!productOrder.productOrderItem?.length) {
      this.logger.debug('No items to calculate tax for');
      return;
    }

    // Phase 1: Extract itemPrices
    const itemPrices = this.taxPriceExtractor.extractItemPrices(productOrder);

    if (itemPrices.length === 0) {
      this.logger.debug('No prices found for tax calculation');
      return;
    }

    // Phase 2: Convert to tax gateway format
    const taxGatewayPrices =
      this.taxGatewayPriceConverter.convertToTaxGatewayPrices(itemPrices);

    // Phase 3: Build payload and call tax engine
    const address = await this.taxAddressExtractor.extractAddress(
      productOrder,
      authContext,
    );

    // Skip tax calculation if no valid address is available
    if (!address) {
      this.logger.info('Skipping tax calculation - no address available', {
        orderId: productOrder.id,
      });
      return;
    }

    const invoiceNumber = productOrder.id;

    this.logger.debug('Calling tax engine', {
      orderId: productOrder.id,
      priceCount: taxGatewayPrices.length,
      status,
    });

    const response = await this.taxEngineClient.calculateTax(authContext, {
      appName: requireEnvVariable('APP_NAME'),
      prices: taxGatewayPrices,
      address,
      status,
      invoiceNumber,
    });

    // Phase 4: Validate and apply results back to order prices
    if (!response.prices?.length) {
      this.logger.silly('Tax engine returned no results');
      return;
    }

    if (response.prices.length !== itemPrices.length) {
      this.logger.error('Tax result count mismatch', {
        expected: itemPrices.length,
        received: response.prices.length,
      });
      throw new BadRequestException(
        `Tax result count mismatch: expected ${itemPrices.length}, received ${response.prices.length}`,
      );
    }

    this.taxGatewayPriceConverter.applyTaxResultsToOrderPrices(
      itemPrices,
      response.prices,
    );

    this.logger.debug('Tax calculation completed', {
      orderId: productOrder.id,
      processedPrices: response.prices.length,
    });
  }
}
