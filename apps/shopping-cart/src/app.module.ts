import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { SwaggerModule } from '@commerce/swagger';

import { CommonModule } from './common/common.module';
import { shoppingCartEnvSchema } from './config/env.schema';
import { ShoppingCartModule } from './shopping-cart/shopping-cart.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: shoppingCartEnvSchema,
      validationOptions: {
        abortEarly: true,
      },
    }),
    CommonModule,
    ShoppingCartModule,
    SwaggerModule,
  ],
})
export class AppModule {}
