import { Module } from '@nestjs/common';

import { SequencesModule } from '@commerce/connectX-gateway';

import { ProductOrderDBModule } from '../db';
import { AcknowledgmentModule } from './modules/acknowledgement';
import { BusinessEnrichmentModule } from './modules/business-enrichment/business-enrichment.module';
import { BusinessValidationModule } from './modules/business-validation/business-validation.module';
import { ExternalValidationModule } from './modules/external-validation/external-validation.module';
import { OrderPricingEngineModule } from './modules/pricing-engine/pricing-engine.module';
import { ProductOrderAssembler } from './product-order.assembler';
import { ProductOrderValidator } from './product-order.validator';

@Module({
  imports: [
    ProductOrderDBModule,
    SequencesModule,
    AcknowledgmentModule,
    BusinessEnrichmentModule,
    BusinessValidationModule,
    ExternalValidationModule,
    OrderPricingEngineModule,
  ],
  providers: [ProductOrderAssembler, ProductOrderValidator],
  exports: [
    ProductOrderAssembler,
    ProductOrderValidator,
    AcknowledgmentModule,
    BusinessEnrichmentModule,
    OrderPricingEngineModule,
  ],
})
export class ProductOrderBusinessModule {}
