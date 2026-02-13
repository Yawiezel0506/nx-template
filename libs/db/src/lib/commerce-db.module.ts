import { Module } from '@nestjs/common';

import { DBConnectionModule } from './connection/connection.module';
import { ModelModule } from './model/model.module';
import { CommerceDBUnitOfWorkModule } from './unit-of-work/unit-of-work.module';

@Module({
  imports: [DBConnectionModule, ModelModule, CommerceDBUnitOfWorkModule],
  exports: [DBConnectionModule, ModelModule, CommerceDBUnitOfWorkModule],
})
export class CommerceDBModule {}
