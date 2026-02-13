import { Module } from '@nestjs/common';

import { OutboxModelManager } from './outbox-model-manager.service';
import { DBConnectionModule } from '../connection/connection.module';

@Module({
  imports: [DBConnectionModule],
  providers: [OutboxModelManager],
  exports: [OutboxModelManager],
})
export class ModelModule {}
