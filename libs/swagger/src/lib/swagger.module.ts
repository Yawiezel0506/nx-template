import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';

import {
  AuthModule,
  AuthenticationMiddleware,
  RolesGuard,
} from '@commerce/auth';

import { SwaggerController } from './controllers/swagger.controller';

@Module({
  imports: [AuthModule],
  controllers: [SwaggerController],
  providers: [RolesGuard],
})
export class SwaggerModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(AuthenticationMiddleware)
      .forRoutes(SwaggerController, 'api');
  }
}
