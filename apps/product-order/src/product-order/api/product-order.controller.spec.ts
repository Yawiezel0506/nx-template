import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';

import { AuthModule } from '@commerce/auth';
import { Im2mGenerationService } from '@commerce/connectX-gateway';
import { DBTenantConnectionManager } from '@commerce/db';

import { ProductOrderController } from './product-order.controller';
import { ProductOrderModelManager } from '../db';
import { ProductOrderModule } from '../product-order.module';

// Mock AuthModule to prevent service initialization issues
@Module({
  providers: [],
  exports: [],
})
class MockAuthModule {}

describe('ProductOrderController', () => {
  let controller: ProductOrderController;
  let module: TestingModule;

  beforeEach(async () => {
    const mockProductOrderModelManager = {
      getProductOrderModel: jest.fn(),
    };

    const mockTenantConnectionManager = {
      getConnection: jest.fn(),
      closeAllConnections: jest.fn().mockResolvedValue(undefined),
    };

    const mockIm2mGenerationService = {
      handleInternalM2MToken: jest.fn(),
    };

    process.env.KINESIS_STREAM_NAME = 'test-stream';
    process.env.METRICS_BATCH_SIZE = '10';
    process.env.METRICS_FLUSH_INTERVAL_MS = '200';
    process.env.METRICS_MAX_QUEUE_SIZE = '1000';

    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
        }),
        ProductOrderModule,
      ],
    })
      .overrideModule(AuthModule)
      .useModule(MockAuthModule)
      .overrideProvider(ProductOrderModelManager)
      .useValue(mockProductOrderModelManager)
      .overrideProvider(DBTenantConnectionManager)
      .useValue(mockTenantConnectionManager)
      .overrideProvider(Im2mGenerationService)
      .useValue(mockIm2mGenerationService)
      .compile();

    controller = await module.resolve<ProductOrderController>(
      ProductOrderController,
    );
  });

  afterEach(async () => {
    if (module) {
      await module.close();
    }
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
