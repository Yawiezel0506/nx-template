import { Module } from '@nestjs/common';

import { DBTenantConnectionManager } from './tenant-connection-manager.service';

@Module({
  providers: [DBTenantConnectionManager],
  exports: [DBTenantConnectionManager],
})
export class DBConnectionModule {}
