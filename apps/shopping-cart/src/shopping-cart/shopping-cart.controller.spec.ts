import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';

import { AuthModule } from '@commerce/auth';
import {
  Im2mGenerationService,
  ProductOfferingClient,
  ProductOfferingModule,
  ProductOfferingQualificationClient,
  ChannelsClient,
  ChannelsModule,
  ProductInventoryClient,
  ProductInventoryModule,
  BillingAccountClient,
  BillingAccountModule,
  ProductOfferingPriceClient,
  ProductOfferingPriceModule,
  ProductSpecificationClient,
  ProductSpecificationModule,
  ResourceClient,
  ResourceModule,
  ExitPointClient,
  ExitPointModule,
} from '@commerce/connectX-gateway';
import { DBTenantConnectionManager } from '@commerce/db';

import { ShoppingCartModelManager } from './db';
import { ShoppingCartController } from './shopping-cart.controller';
import { ShoppingCartModule } from './shopping-cart.module';
import { CartPricingEngineModule } from '../modules/pricing-engine/pricing-engine.module';
import { CartPricingEngineService } from '../modules/pricing-engine/pricing-engine.service';

// Mock module that provides CartPricingEngineService without dependencies
@Module({
  providers: [
    {
      provide: CartPricingEngineService,
      useValue: {
        price: jest.fn(),
      },
    },
  ],
  exports: [CartPricingEngineService],
})
class MockCartPricingEngineModule {}

// Mock AuthModule to prevent service initialization issues
@Module({
  providers: [],
  exports: [],
})
class MockAuthModule {}

// Mock ProductOfferingModule to prevent ProductOfferingClient initialization
@Module({
  providers: [
    {
      provide: ProductOfferingClient,
      useValue: {
        getProductOfferingById: jest.fn(),
        getProductOfferingByRef: jest.fn(),
      },
    },
  ],
  exports: [ProductOfferingClient],
})
class MockProductOfferingModule {}

// Mock ChannelsModule to prevent ChannelsClient initialization
@Module({
  providers: [
    {
      provide: ChannelsClient,
      useValue: {
        getChannelById: jest.fn(),
      },
    },
  ],
  exports: [ChannelsClient],
})
class MockChannelsModule {}

// Mock ProductInventoryModule to prevent ProductInventoryClient initialization
@Module({
  providers: [
    {
      provide: ProductInventoryClient,
      useValue: {
        getProductById: jest.fn(),
      },
    },
  ],
  exports: [ProductInventoryClient],
})
class MockProductInventoryModule {}

// Mock BillingAccountModule to prevent BillingAccountClient initialization
@Module({
  providers: [
    {
      provide: BillingAccountClient,
      useValue: {
        getBillingAccountById: jest.fn(),
      },
    },
  ],
  exports: [BillingAccountClient],
})
class MockBillingAccountModule {}

// Mock ProductOfferingPriceModule to prevent ProductOfferingPriceClient initialization
@Module({
  providers: [
    {
      provide: ProductOfferingPriceClient,
      useValue: {
        getProductOfferingPriceById: jest.fn(),
      },
    },
  ],
  exports: [ProductOfferingPriceClient],
})
class MockProductOfferingPriceModule {}

// Mock ProductSpecificationModule to prevent ProductSpecificationClient initialization
@Module({
  providers: [
    {
      provide: ProductSpecificationClient,
      useValue: {
        getProductSpecificationById: jest.fn(),
        getProductSpecificationByRef: jest.fn(),
      },
    },
  ],
  exports: [ProductSpecificationClient],
})
class MockProductSpecificationModule {}

// Mock ResourceModule to prevent ResourceClient initialization
@Module({
  providers: [
    {
      provide: ResourceClient,
      useValue: {
        getResourceById: jest.fn(),
      },
    },
  ],
  exports: [ResourceClient],
})
class MockResourceModule {}

// Mock ExitPointModule to prevent ExitPointClient initialization
@Module({
  providers: [
    {
      provide: ExitPointClient,
      useValue: {
        invokeExitPoint: jest.fn(),
      },
    },
  ],
  exports: [ExitPointClient],
})
class MockExitPointModule {}

describe('ShoppingCartController', () => {
  let controller: ShoppingCartController;
  let module: TestingModule;

  beforeEach(async () => {
    const mockShoppingCartModelManager = {
      getShoppingCartModel: jest.fn(),
    };

    const mockTenantConnectionManager = {
      getConnection: jest.fn(),
      closeAllConnections: jest.fn().mockResolvedValue(undefined),
    };

    const mockProductOfferingQualificationClient = {
      createProductOfferingQualification: jest.fn(),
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
        ShoppingCartModule,
      ],
    })
      .overrideModule(CartPricingEngineModule)
      .useModule(MockCartPricingEngineModule)
      .overrideModule(AuthModule)
      .useModule(MockAuthModule)
      .overrideModule(ProductOfferingModule)
      .useModule(MockProductOfferingModule)
      .overrideModule(ChannelsModule)
      .useModule(MockChannelsModule)
      .overrideModule(ProductInventoryModule)
      .useModule(MockProductInventoryModule)
      .overrideModule(BillingAccountModule)
      .useModule(MockBillingAccountModule)
      .overrideModule(ProductOfferingPriceModule)
      .useModule(MockProductOfferingPriceModule)
      .overrideModule(ProductSpecificationModule)
      .useModule(MockProductSpecificationModule)
      .overrideModule(ResourceModule)
      .useModule(MockResourceModule)
      .overrideModule(ExitPointModule)
      .useModule(MockExitPointModule)
      .overrideProvider(ShoppingCartModelManager)
      .useValue(mockShoppingCartModelManager)
      .overrideProvider(DBTenantConnectionManager)
      .useValue(mockTenantConnectionManager)
      .overrideProvider(ProductOfferingQualificationClient)
      .useValue(mockProductOfferingQualificationClient)
      .overrideProvider(Im2mGenerationService)
      .useValue(mockIm2mGenerationService)
      .compile();

    controller = await module.resolve<ShoppingCartController>(
      ShoppingCartController,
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
