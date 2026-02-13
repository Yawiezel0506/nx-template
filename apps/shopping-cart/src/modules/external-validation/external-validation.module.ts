import { Module } from '@nestjs/common';

import { ExitPointModule } from '@commerce/connectX-gateway';

import { ExternalValidationService } from './external-validation.service';
import { ContractResponseModule } from '../../shopping-cart/contract/response';
import { ShoppingCartToExitPointRequestMapper } from '../../shopping-cart/mappers/shopping-cart-to-exit-point-request.mapper';

@Module({
  imports: [ExitPointModule, ContractResponseModule],
  providers: [ExternalValidationService, ShoppingCartToExitPointRequestMapper],
  exports: [ExternalValidationService],
})
export class ExternalValidationModule {}
