import { Module } from '@nestjs/common';

import { OutboxService } from './outbox.service';
import { ContractResponseModule } from '../../../contract/response';

@Module({
  imports: [ContractResponseModule],
  providers: [OutboxService],
  exports: [OutboxService],
})
export class OutboxModule {}
