import { Test, TestingModule } from '@nestjs/testing';

import { BaseAuthContext } from '@commerce/auth';
import {
  BillingAccountClient,
  ProductInventoryClient,
  ProductOfferingClient,
} from '@commerce/connectX-gateway';
import { Product } from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';

import { ReactivateAccountCartValidatorService } from './reactivate-account-cart.validator.service';
import { CartItem, ShoppingCart } from '../../../../shopping-cart/db';

const mockAuthContext = { tenantId: 't1' } as BaseAuthContext;

const createMockContext = (): CXReqContext =>
  ({
    getAuthContext: () => mockAuthContext,
  }) as CXReqContext;

const createCart = (items: Partial<CartItem>[]): ShoppingCart =>
  ({
    id: 'cart1',
    cartItem: items.map((item, i) => ({
      id: `item-${i + 1}`,
      action: 'add',
      ...item,
    })),
  }) as ShoppingCart;

const reactivateOfferingRef = {
  id: 'po-reactivate',
  href: 'https://catalog.example/productOffering/po-reactivate',
};

describe('ReactivateAccountCartValidatorService', () => {
  let validator: ReactivateAccountCartValidatorService;

  const mockProductOfferingClient = {
    getProductOfferingByRef: jest.fn(),
  };
  const mockBillingAccountClient = {
    getBillingAccountById: jest.fn(),
  };
  const mockProductInventoryClient = {
    getProductById: jest.fn(),
    listProducts: jest.fn().mockResolvedValue([]),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReactivateAccountCartValidatorService,
        { provide: ProductOfferingClient, useValue: mockProductOfferingClient },
        { provide: BillingAccountClient, useValue: mockBillingAccountClient },
        {
          provide: ProductInventoryClient,
          useValue: mockProductInventoryClient,
        },
      ],
    }).compile();

    validator = module.get(ReactivateAccountCartValidatorService);
  });

  it('does nothing when cart has no items', async () => {
    const cart = createCart([]);
    await expect(
      validator.validate(createMockContext(), cart),
    ).resolves.not.toThrow();
    expect(
      mockProductOfferingClient.getProductOfferingByRef,
    ).not.toHaveBeenCalled();
  });

  it('does nothing when no cart item is a Reactivate Account offer', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po1',
      offerType: 'Plan',
      prodSpecCharValueUse: [],
    } as never);
    const cart = createCart([
      {
        productOffering: { id: 'po1' },
        product: {},
      },
    ]);
    await expect(
      validator.validate(createMockContext(), cart),
    ).resolves.not.toThrow();
  });

  it('passes when single Reactivate Account item with valid billingAccountId and BA suspended', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po-reactivate',
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    } as never);
    mockBillingAccountClient.getBillingAccountById.mockResolvedValue({
      id: 'ba1',
      state: 'suspended',
    } as never);
    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: {
          productCharacteristic: [{ name: 'billingAccountId', value: 'ba1' }],
        },
      },
    ]);
    await expect(
      validator.validate(createMockContext(), cart),
    ).resolves.not.toThrow();
  });

  it('throws when Reactivate Account offer is in cart with more than one item', async () => {
    mockProductOfferingClient.getProductOfferingByRef
      .mockResolvedValueOnce({
        id: 'po-reactivate',
        offerType: 'Action',
        prodSpecCharValueUse: [
          {
            name: 'Product Action',
            productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
          },
        ],
      } as never)
      .mockResolvedValue({
        id: 'po2',
        offerType: 'Plan',
        prodSpecCharValueUse: [],
      } as never);
    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: {
          productCharacteristic: [{ name: 'billingAccountId', value: 'ba1' }],
        },
      },
      {
        productOffering: { id: 'po2' },
        product: {},
      },
    ]);
    await expect(validator.validate(createMockContext(), cart)).rejects.toThrow(
      /must be the only item in the cart/,
    );
  });

  it('throws when Reactivate Account item has no billingAccountId characteristic', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po-reactivate',
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    } as never);
    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: { productCharacteristic: [] },
      },
    ]);
    await expect(validator.validate(createMockContext(), cart)).rejects.toThrow(
      /billingAccountId/,
    );
  });

  it('throws when billing account is not in suspended state (active)', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po-reactivate',
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    } as never);
    mockBillingAccountClient.getBillingAccountById.mockResolvedValue({
      id: 'ba1',
      state: 'active',
    } as never);
    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: {
          productCharacteristic: [{ name: 'billingAccountId', value: 'ba1' }],
        },
      },
    ]);
    await expect(validator.validate(createMockContext(), cart)).rejects.toThrow(
      /must be in suspended state/,
    );
  });

  it('passes when billing account is in closed state', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po-reactivate',
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    } as never);
    mockBillingAccountClient.getBillingAccountById.mockResolvedValue({
      id: 'ba1',
      state: 'closed',
    } as never);
    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: {
          productCharacteristic: [{ name: 'billingAccountId', value: 'ba1' }],
        },
      },
    ]);
    await expect(
      validator.validate(createMockContext(), cart),
    ).resolves.not.toThrow();
  });

  it('passes when relatedProducts are valid (same BA, suspended, not delivery/action)', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po-reactivate',
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    } as never);
    mockBillingAccountClient.getBillingAccountById.mockResolvedValue({
      id: 'ba1',
      state: 'suspended',
    } as never);
    const validProduct: Product = {
      id: 'pi1',
      billingAccount: { id: 'ba1' },
      status: 'suspended',
      productSpecification: { id: 'spec1', '@referredType': 'SomeProductSpec' },
    } as Product;
    mockProductInventoryClient.getProductById.mockResolvedValue(validProduct);

    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: {
          productCharacteristic: [
            { name: 'billingAccountId', value: 'ba1' },
            { name: 'relatedProducts', value: ['pi1'] },
          ],
        },
      },
    ]);
    await expect(
      validator.validate(createMockContext(), cart),
    ).resolves.not.toThrow();
  });

  it('throws when related product does not belong to same billing account', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po-reactivate',
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    } as never);
    mockBillingAccountClient.getBillingAccountById.mockResolvedValue({
      id: 'ba1',
      state: 'suspended',
    } as never);
    mockProductInventoryClient.getProductById.mockResolvedValue({
      id: 'pi1',
      billingAccount: { id: 'ba2' },
      status: 'suspended',
    } as never);

    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: {
          productCharacteristic: [
            { name: 'billingAccountId', value: 'ba1' },
            { name: 'relatedProducts', value: ['pi1'] },
          ],
        },
      },
    ]);
    await expect(validator.validate(createMockContext(), cart)).rejects.toThrow(
      /does not belong to billing account/,
    );
  });

  it('throws when related product is not suspended', async () => {
    mockProductOfferingClient.getProductOfferingByRef.mockResolvedValue({
      id: 'po-reactivate',
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    } as never);
    mockBillingAccountClient.getBillingAccountById.mockResolvedValue({
      id: 'ba1',
      state: 'suspended',
    } as never);
    mockProductInventoryClient.getProductById.mockResolvedValue({
      id: 'pi1',
      billingAccount: { id: 'ba1' },
      status: 'active',
    } as never);

    const cart = createCart([
      {
        productOffering: reactivateOfferingRef,
        product: {
          productCharacteristic: [
            { name: 'billingAccountId', value: 'ba1' },
            { name: 'relatedProducts', value: ['pi1'] },
          ],
        },
      },
    ]);
    await expect(validator.validate(createMockContext(), cart)).rejects.toThrow(
      /suspended state/,
    );
  });
});
