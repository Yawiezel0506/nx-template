import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';

import { AuthenticationMiddleware, AuthModule } from '@commerce/auth';
import { ResponseModule } from '@commerce/response';

import { CancelProductOrderController } from './cancel-product-order.controller';
import { CancelProductOrderCreateService } from './create/cancel-product-order.create.service';
import { ContractResponseModule } from '../product-order/contract/response';
import { CancelProductOrderCreateValidationModule as CreateCancelProductOrderValidationModule } from './create/validation/cancel-product-order.create.validation.module';
import { CancelProductOrderReadService } from './read/cancel-product-order.read.service';
import { CancelProductOrderReadValidationModule as ReadCancelProductOrderValidationModule } from './read/validation/cancel-product-order.read.validation.module';
import { CancelProductOrderRepositoryService } from './repository/cancel-product-order.repository.service';

@Module({
  imports: [
    CreateCancelProductOrderValidationModule,
    ReadCancelProductOrderValidationModule,
    ContractResponseModule,
    ResponseModule,
    AuthModule,
  ],
  controllers: [CancelProductOrderController],
  providers: [
    CancelProductOrderRepositoryService,
    CancelProductOrderCreateService,
    CancelProductOrderReadService,
  ],
})
export class CancelProductOrderModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthenticationMiddleware)
      .forRoutes(CancelProductOrderController);
  }
}
