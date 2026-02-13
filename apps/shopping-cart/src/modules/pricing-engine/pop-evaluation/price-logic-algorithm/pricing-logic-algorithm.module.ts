import { Module } from '@nestjs/common';

import { LogicAlgorithmModule } from '@commerce/connectX-gateway';

import { LogicAlgorithmService } from './pricing-logic-algorithm.service';

@Module({
  providers: [LogicAlgorithmService],
  imports: [LogicAlgorithmModule],
  exports: [LogicAlgorithmService],
})
export class PricingLogicAlgorithmModule {}
