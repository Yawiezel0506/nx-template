import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';

import { AuthModule } from '@commerce/auth';
import { Im2mGenerationService } from '@commerce/connectX-gateway';

import { CancelProductOrderController } from './cancel-product-order.controller';
import { CancelProductOrderModule } from './cancel-product-order.module';

// Mock AuthModule to prevent service initialization issues
@Module({
  providers: [],
  exports: [],
})
class MockAuthModule {}

describe('CancelProductOrderController', () => {
  let controller: CancelProductOrderController;

  beforeEach(async () => {
    const mockIm2mGenerationService = {
      handleInternalM2MToken: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
        }),
        CancelProductOrderModule,
      ],
    })
      .overrideModule(AuthModule)
      .useModule(MockAuthModule)
      .overrideProvider(Im2mGenerationService)
      .useValue(mockIm2mGenerationService)
      .compile();

    controller = module.get<CancelProductOrderController>(
      CancelProductOrderController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
