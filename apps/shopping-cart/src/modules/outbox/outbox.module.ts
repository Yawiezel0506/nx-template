import { Module } from '@nestjs/common';

import { OutboxService } from './outbox.service';
import { ContractResponseModule } from '../../shopping-cart/contract/response';

@Module({
  imports: [ContractResponseModule],
  providers: [OutboxService],
  exports: [OutboxService],
})
export class OutboxModule {}
