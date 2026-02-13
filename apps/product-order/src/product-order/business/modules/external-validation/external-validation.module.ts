import { Module } from '@nestjs/common';

import { ExitPointModule } from '@commerce/connectX-gateway';

import { ExternalValidationService } from './external-validation.service';
import { ProductOrderToExitPointRequestMapper } from './product-order-to-exit-point-request.mapper';
import { ContractResponseModule } from '../../../contract/response';

@Module({
  imports: [ExitPointModule, ContractResponseModule],
  providers: [ExternalValidationService, ProductOrderToExitPointRequestMapper],
  exports: [ExternalValidationService],
})
export class ExternalValidationModule {}
