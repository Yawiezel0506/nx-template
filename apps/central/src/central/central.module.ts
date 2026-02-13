import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { AuthenticationMiddleware, AuthModule } from '@commerce/auth';
import { cxReqContextMiddleware } from '@commerce/request';

import { CentralController } from './central.controller';
import { DynamoDBService } from './services/dynamodb.service';
import { MetricsAggregationService } from './services/metrics-aggregation.service';
import { OtelTransformationService } from './services/otel-transformation.service';
import { RedisService } from './services/redis.service';

@Module({
  imports: [AuthModule],
  controllers: [CentralController],
  providers: [
    DynamoDBService,
    RedisService,
    MetricsAggregationService,
    OtelTransformationService,
  ],
})
export class CentralModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthenticationMiddleware, cxReqContextMiddleware)
      .forRoutes(CentralController);
  }
}
