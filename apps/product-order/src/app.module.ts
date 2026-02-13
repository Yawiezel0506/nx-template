import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { SwaggerModule } from '@commerce/swagger';

import { CancelProductOrderModule } from './cancel-product-order/cancel-product-order.module';
import { CommonModule } from './common/common.module';
import { productOrderEnvSchema } from './config/env.schema';
import { ProductOrderModule } from './product-order/product-order.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: productOrderEnvSchema,
      validationOptions: {
        abortEarly: true,
      },
    }),
    CommonModule,
    ProductOrderModule,
    CancelProductOrderModule,
    SwaggerModule,
  ],
})
export class AppModule {}
