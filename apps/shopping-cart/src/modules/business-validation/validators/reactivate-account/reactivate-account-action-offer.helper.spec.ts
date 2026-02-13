import { BaseAuthContext } from '@commerce/auth';
import { ProductOfferingClient } from '@commerce/connectX-gateway';
import { ProductOffering } from '@commerce/dtos';

import { isReactivateAccountActionOffer } from './reactivate-account-action-offer.helper';

const mockAuthContext = { tenantId: 't1' } as BaseAuthContext;

const createPo = (overrides: Partial<ProductOffering>): ProductOffering =>
  ({
    id: 'po1',
    href: 'https://catalog.example/productOffering/po1',
    name: 'Offering',
    offerType: undefined,
    prodSpecCharValueUse: [],
    ...overrides,
  }) as ProductOffering;

describe('isReactivateAccountActionOffer', () => {
  it('returns true when offerType is Action and Product Action value is ReactivateAccount', async () => {
    const po = createPo({
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    });
    const client = {
      getProductOfferingByRef: jest.fn().mockResolvedValue(po),
    } as unknown as ProductOfferingClient;

    const result = await isReactivateAccountActionOffer(
      client,
      mockAuthContext,
      { id: 'po1' },
    );
    expect(result).toBe(true);
  });

  it('returns false when offerType is not Action', async () => {
    const po = createPo({
      offerType: 'Plan',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'ReactivateAccount' }],
        },
      ],
    });
    const client = {
      getProductOfferingByRef: jest.fn().mockResolvedValue(po),
    } as unknown as ProductOfferingClient;

    const result = await isReactivateAccountActionOffer(
      client,
      mockAuthContext,
      { id: 'po1' },
    );
    expect(result).toBe(false);
  });

  it('returns false when Product Action value is not ReactivateAccount', async () => {
    const po = createPo({
      offerType: 'Action',
      prodSpecCharValueUse: [
        {
          name: 'Product Action',
          productSpecCharacteristicValue: [{ value: 'OtherAction' }],
        },
      ],
    });
    const client = {
      getProductOfferingByRef: jest.fn().mockResolvedValue(po),
    } as unknown as ProductOfferingClient;

    const result = await isReactivateAccountActionOffer(
      client,
      mockAuthContext,
      { id: 'po1' },
    );
    expect(result).toBe(false);
  });
});
