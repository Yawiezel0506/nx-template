import {
  type ShoppingCart,
  type ShoppingCart_Create,
  type ShoppingCart_Update,
  ITEM_ACTION,
} from '@commerce/dtos';

const now = new Date().toISOString();
const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

export const SHOPPING_CART_CREATE_EXAMPLE: ShoppingCart_Create = {
  cartItem: [
    {
      id: '01',
      quantity: 3,
      action: ITEM_ACTION.ADD,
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
              value: 29.99,
            },
            '@type': 'Money',
          },
          '@type': 'CartPrice',
        },
      ],
      '@type': 'CartItem',
    },
    {
      id: '02',
      quantity: 2,
      action: ITEM_ACTION.ADD,
      productOffering: {
        id: 'p-201',
        name: 'USB-C Hub',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 79.99,
            },
            '@type': 'Money',
          },
          '@type': 'CartPrice',
        },
      ],
      '@type': 'CartItem',
    },
  ],
  cartTotalPrice: [
    {
      name: 'Total',
      priceType: 'oneTime',
      price: {
        taxIncludedAmount: {
          unit: 'USD',
          value: 229.95,
        },
        '@type': 'Money',
      },
      '@type': 'CartPrice',
    },
  ],
  relatedParty: [
    {
      id: 'customer-1',
      '@referredType': 'Customer',
      role: 'Buyer',
      name: 'Jane Smith',
      '@type': 'RelatedParty',
    },
  ],
  contactMedium: [
    {
      mediumType: 'email',
      preferred: true,
      characteristic: {
        emailAddress: 'jane.smith@example.com',
        '@type': 'MediumCharacteristic',
      },
      '@type': 'ContactMedium',
    },
  ],
  validFor: {
    startDateTime: now,
    endDateTime: futureDate,
  },
  '@type': 'ShoppingCart',
  '@schemaLocation':
    'https://www.tmforum.org/schemas/ShoppingCart/ShoppingCart.schema.json',
};

export const SHOPPING_CART_UPDATE_EXAMPLE: ShoppingCart_Update = {
  cartItem: [
    {
      id: '01',
      quantity: 5,
      action: ITEM_ACTION.MODIFY,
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
              value: 29.99,
            },
            '@type': 'Money',
          },
          '@type': 'CartPrice',
        },
      ],
      '@type': 'CartItem',
    },
    {
      id: '03',
      quantity: 1,
      action: ITEM_ACTION.ADD,
      productOffering: {
        id: 'p-300',
        name: 'Wireless Keyboard',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 99.99,
            },
            '@type': 'Money',
          },
          '@type': 'CartPrice',
        },
      ],
      '@type': 'CartItem',
    },
  ],
  relatedParty: [
    {
      id: 'customer-1',
      '@referredType': 'Customer',
      role: 'Buyer',
      name: 'Jane Smith',
      '@type': 'RelatedParty',
    },
  ],
  '@type': 'ShoppingCart',
};

export const SHOPPING_CART_FULL_EXAMPLE: ShoppingCart = {
  id: 'SC-5000',
  href: '/shoppingCart/SC-5000',
  cartItem: [
    {
      id: '01',
      quantity: 3,
      action: ITEM_ACTION.ADD,
      status: 'active',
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
              value: 29.99,
            },
            '@type': 'Money',
          },
          '@type': 'CartPrice',
        },
      ],
      '@type': 'CartItem',
    },
    {
      id: '02',
      quantity: 2,
      action: ITEM_ACTION.ADD,
      status: 'active',
      productOffering: {
        id: 'p-201',
        name: 'USB-C Hub',
        href: '/productOffering/p-201',
        '@type': 'ProductOffering',
      },
      itemPrice: [
        {
          name: 'Unit Price',
          priceType: 'oneTime',
          price: {
            taxIncludedAmount: {
              unit: 'USD',
              value: 79.99,
            },
            '@type': 'Money',
          },
          '@type': 'CartPrice',
        },
      ],
      '@type': 'CartItem',
    },
  ],
  cartTotalPrice: [
    {
      name: 'Total',
      priceType: 'oneTime',
      price: {
        taxIncludedAmount: {
          unit: 'USD',
          value: 229.95,
        },
        '@type': 'Money',
      },
      '@type': 'CartPrice',
    },
  ],
  relatedParty: [
    {
      id: 'customer-1',
      '@referredType': 'Customer',
      role: 'Buyer',
      name: 'Jane Smith',
      href: '/partyRole/customer-1',
      '@type': 'RelatedParty',
    },
  ],
  contactMedium: [
    {
      mediumType: 'email',
      preferred: true,
      characteristic: {
        emailAddress: 'jane.smith@example.com',
        '@type': 'MediumCharacteristic',
      },
      '@type': 'ContactMedium',
    },
    {
      mediumType: 'phone',
      preferred: false,
      characteristic: {
        phoneNumber: '+1-555-123-4567',
        '@type': 'MediumCharacteristic',
      },
      '@type': 'ContactMedium',
    },
  ],
  validFor: {
    startDateTime: now,
    endDateTime: futureDate,
  },
  '@type': 'ShoppingCart',
  '@schemaLocation':
    'https://www.tmforum.org/schemas/ShoppingCart/ShoppingCart.schema.json',
};

export const SHOPPING_CART_CREATE_MINIMAL_EXAMPLE: ShoppingCart_Create = {
  cartItem: [
    {
      id: '01',
      quantity: 1,
      action: ITEM_ACTION.ADD,
      productOffering: {
        id: 'p-100',
        name: 'Product Name',
        '@type': 'ProductOffering',
      },
      '@type': 'CartItem',
    },
  ],
  '@type': 'ShoppingCart',
};

export const SHOPPING_CART_UPDATE_ADD_ITEM_EXAMPLE: ShoppingCart_Update = {
  cartItem: [
    {
      id: '03',
      quantity: 1,
      action: ITEM_ACTION.ADD,
      productOffering: {
        id: 'p-300',
        name: 'New Product',
        '@type': 'ProductOffering',
      },
      '@type': 'CartItem',
    },
  ],
  '@type': 'ShoppingCart',
};
