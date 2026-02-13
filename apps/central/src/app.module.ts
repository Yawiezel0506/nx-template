import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { SwaggerModule } from '@commerce/swagger';

import { CentralModule } from './central/central.module';
import { CommonModule } from './common/common.module';
import { centralEnvSchema } from './config/env.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: centralEnvSchema,
      validationOptions: {
        abortEarly: true,
      },
    }),
    CommonModule,
    CentralModule,
    SwaggerModule,
  ],
})
export class AppModule {}
