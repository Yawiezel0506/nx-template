import type {
  ProductOrder,
  ProductOrder_Create,
  ProductOrder_Update,
} from '@commerce/dtos';
import {
  ITEM_ACTION,
  ProductOrderItemStateEnum,
  ProductOrderStateEnum,
} from '@commerce/dtos';

const now = new Date().toISOString();
const futureDate = new Date(
  Date.now() + 14 * 24 * 60 * 60 * 1000,
).toISOString();
const pastDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

export const PRODUCT_ORDER_CREATE_EXAMPLE: ProductOrder_Create = {
  category: 'residential',
  description: 'Order for wireless mouse and mechanical keyboard',
  externalId: 'CUSTOMER-ORDER-2024-001',
  notificationContact: 'customer@example.com',
  priority: '2',
  requestedCompletionDate: futureDate,
  requestedStartDate: now,
  productOrderItem: [
    {
      id: '01',
      action: ITEM_ACTION.ADD,
      quantity: 1,
      productOffering: {
        id: 'p-100',
        name: 'Wireless Mouse',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 49.99,
            },
            '@type': 'Money',
          },
          '@type': 'OrderPrice',
        },
      ],
      '@type': 'ProductOrderItem',
    },
    {
      id: '02',
      action: ITEM_ACTION.ADD,
      quantity: 1,
      productOffering: {
        id: 'p-101',
        name: 'Mechanical Keyboard',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 129.99,
            },
            '@type': 'Money',
          },
          '@type': 'OrderPrice',
        },
      ],
      '@type': 'ProductOrderItem',
    },
  ],
  orderTotalPrice: [
    {
      name: 'Total',
      priceType: 'oneTime',
      price: {
        taxIncludedAmount: {
          unit: 'USD',
          value: 179.98,
        },
        '@type': 'Money',
      },
      '@type': 'OrderPrice',
    },
  ],
  relatedParty: [
    {
      id: 'customer-1',
      '@referredType': 'Customer',
      role: 'Buyer',
      name: 'John Doe',
      '@type': 'RelatedParty',
    },
  ],
  billingAccount: {
    id: 'BA-12345',
    href: '/billingAccount/BA-12345',
    name: 'Primary Billing Account',
    '@type': 'BillingAccountRef',
  },
  note: [
    {
      text: 'Please deliver to front desk',
      author: 'John Doe',
      date: now,
      '@type': 'Note',
    },
  ],
  '@type': 'ProductOrder',
  '@schemaLocation':
    'https://www.tmforum.org/schemas/ProductOrdering/ProductOrder.schema.json',
};

export const PRODUCT_ORDER_UPDATE_EXAMPLE: ProductOrder_Update = {
  description: 'Updated order description - added expedited shipping',
  priority: '1',
  requestedCompletionDate: new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000,
  ).toISOString(),
  productOrderItem: [
    {
      id: '01',
      action: ITEM_ACTION.MODIFY,
      quantity: 2,
      state: ProductOrderItemStateEnum.InProgress,
      productOffering: {
        id: 'p-100',
        name: 'Wireless Mouse',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 49.99,
            },
            '@type': 'Money',
          },
          '@type': 'OrderPrice',
        },
      ],
      '@type': 'ProductOrderItem',
    },
  ],
  note: [
    {
      text: 'Customer requested quantity change',
      author: 'Order Manager',
      date: now,
      '@type': 'Note',
    },
  ],
  '@type': 'ProductOrder',
};

export const PRODUCT_ORDER_FULL_EXAMPLE: ProductOrder = {
  id: 'PO-12345',
  href: '/productOrder/PO-12345',
  orderDate: pastDate,
  state: ProductOrderStateEnum.InProgress,
  category: 'residential',
  description: 'Order for wireless mouse and mechanical keyboard',
  externalId: 'CUSTOMER-ORDER-2024-001',
  notificationContact: 'customer@example.com',
  priority: '2',
  requestedCompletionDate: futureDate,
  requestedStartDate: pastDate,
  expectedCompletionDate: futureDate,
  productOrderItem: [
    {
      id: '01',
      action: ITEM_ACTION.ADD,
      quantity: 1,
      state: ProductOrderItemStateEnum.InProgress,
      productOffering: {
        id: 'p-100',
        name: 'Wireless Mouse',
        href: '/productOffering/p-100',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 49.99,
            },
            '@type': 'Money',
          },
          '@type': 'OrderPrice',
        },
      ],
      '@type': 'ProductOrderItem',
    },
    {
      id: '02',
      action: ITEM_ACTION.ADD,
      quantity: 1,
      state: ProductOrderItemStateEnum.InProgress,
      productOffering: {
        id: 'p-101',
        name: 'Mechanical Keyboard',
        href: '/productOffering/p-101',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 129.99,
            },
            '@type': 'Money',
          },
          '@type': 'OrderPrice',
        },
      ],
      '@type': 'ProductOrderItem',
    },
  ],
  orderTotalPrice: [
    {
      name: 'Total',
      priceType: 'oneTime',
      price: {
        taxIncludedAmount: {
          unit: 'USD',
          value: 179.98,
        },
        '@type': 'Money',
      },
      '@type': 'OrderPrice',
    },
  ],
  relatedParty: [
    {
      id: 'customer-1',
      '@referredType': 'Customer',
      role: 'Buyer',
      name: 'John Doe',
      href: '/partyRole/customer-1',
      '@type': 'RelatedParty',
    },
    {
      id: 'seller-1',
      '@referredType': 'Organization',
      role: 'Seller',
      name: 'Tech Store Inc.',
      href: '/partyRole/seller-1',
      '@type': 'RelatedParty',
    },
  ],
  billingAccount: {
    id: 'BA-12345',
    href: '/billingAccount/BA-12345',
    name: 'Primary Billing Account',
    '@type': 'BillingAccountRef',
  },
  note: [
    {
      text: 'Please deliver to front desk',
      author: 'John Doe',
      date: pastDate,
      '@type': 'Note',
    },
  ],
  '@type': 'ProductOrder',
  '@schemaLocation':
    'https://www.tmforum.org/schemas/ProductOrdering/ProductOrder.schema.json',
};

export const PRODUCT_ORDER_CREATE_MINIMAL_EXAMPLE: ProductOrder_Create = {
  productOrderItem: [
    {
      id: '01',
      action: ITEM_ACTION.ADD,
      productOffering: {
        id: 'p-100',
        name: 'Product Name',
        '@type': 'ProductOffering',
      },
      '@type': 'ProductOrderItem',
    },
  ],
  '@type': 'ProductOrder',
};

export const PRODUCT_ORDER_UPDATE_STATE_CHANGE_EXAMPLE: ProductOrder_Update = {
  state: ProductOrderStateEnum.Acknowledged,
  productOrderItem: [
    {
      id: '01',
      action: ITEM_ACTION.MODIFY,
      state: ProductOrderItemStateEnum.InProgress,
      productOffering: {
        id: 'p-100',
        name: 'Product Name',
        '@type': 'ProductOffering',
      },
      '@type': 'ProductOrderItem',
    },
  ],
  '@type': 'ProductOrder',
};
