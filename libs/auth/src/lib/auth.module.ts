import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';

import { RolesGuard } from './guards/roles.guard';
import { AuthenticationMiddleware } from './middlewares/authentication.middleware';
import { ApiKeyService } from './services/api-key.service';
import { TokenService } from './services/token.service';

@Module({
  imports: [CacheModule.register()],
  providers: [
    AuthenticationMiddleware,
    RolesGuard,
    ApiKeyService,
    TokenService,
  ],
  exports: [AuthenticationMiddleware, RolesGuard, ApiKeyService, TokenService],
})
export class AuthModule {}
