import { Module } from '@nestjs/common';

import {
  BillingAccountModule,
  TaxEngineModule,
} from '@commerce/connectX-gateway';

import { TaxAddressExtractorService } from './tax-address-extractor.service';
import { TaxCalculatorService } from './tax-calculator.service';
import { TaxGatewayPriceConverterService } from './tax-gateway-price-converter.service';
import { TaxPriceExtractorService } from './tax-price-extractor.service';

@Module({
  imports: [TaxEngineModule, BillingAccountModule],
  providers: [
    TaxCalculatorService,
    TaxPriceExtractorService,
    TaxGatewayPriceConverterService,
    TaxAddressExtractorService,
  ],
  exports: [TaxCalculatorService],
})
export class TaxCalculationModule {}
