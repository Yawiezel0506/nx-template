import { Module } from '@nestjs/common';

import { EarlyTerminationFeeConstraintEvaluation } from './early-termination-fee-constraint';
import { GenericConstraintEvaluation } from './generic-constraint';
import { PriceConstraintService } from './price-constraint.service';
import { ConstraintsRulesEngineService } from './rules-engine.service';

@Module({
  providers: [
    PriceConstraintService,
    GenericConstraintEvaluation,
    ConstraintsRulesEngineService,
    EarlyTerminationFeeConstraintEvaluation,
  ],
  exports: [PriceConstraintService],
})
export class PriceConstraintModule {}
