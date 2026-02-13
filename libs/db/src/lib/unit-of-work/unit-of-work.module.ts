import { Module } from '@nestjs/common';

import { TransactionCollectionCreationHandler } from './transaction-collection-creation.handler';
import { UnitOfWorkService } from './unit-of-work.service';
import { DBConnectionModule } from '../connection/connection.module';

@Module({
  imports: [DBConnectionModule],
  providers: [TransactionCollectionCreationHandler, UnitOfWorkService],
  exports: [UnitOfWorkService],
})
export class CommerceDBUnitOfWorkModule {}
