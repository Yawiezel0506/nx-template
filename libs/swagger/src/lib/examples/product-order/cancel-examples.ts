import type { CancelProductOrder_Create } from '@commerce/dtos';

const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

export const CANCEL_PRODUCT_ORDER_CREATE_EXAMPLE: CancelProductOrder_Create = {
  cancellationReason: 'Customer requested cancellation - no longer needed',
  requestedCancellationDate: futureDate,
  productOrder: {
    id: 'PO-12345',
    href: '/productOrder/PO-12345',
    name: 'Product Order PO-12345',
    '@type': 'ProductOrderRef',
  },
  '@type': 'CancelProductOrder',
  '@schemaLocation':
    'https://www.tmforum.org/schemas/ProductOrdering/CancelProductOrder.schema.json',
};

export const CANCEL_PRODUCT_ORDER_CREATE_MINIMAL_EXAMPLE: CancelProductOrder_Create =
  {
    productOrder: {
      id: 'PO-12345',
      href: '/productOrder/PO-12345',
      '@type': 'ProductOrderRef',
    },
    '@type': 'CancelProductOrder',
  };
