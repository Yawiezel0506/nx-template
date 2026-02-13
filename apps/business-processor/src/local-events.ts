export const SHOPPING_CART_CREATE_EVENT = {
  eventId: '868d7471-c421-44e6-8622-72ec5174a126',
  eventTime: '2026-01-07T21:44:26.500246+00:00',
  eventType: 'ShoppingCartCreateEvent',
  tenantId: '67a49e8ded4ad64d09a252b2',
  event: {
    shoppingCart: {
      id: '90d8a99f-1138-492c-b79b-3cdc9a5dd4b1',
      cartItem: [
        {
          id: '16fa6841-e782-4f00-b769-3918a040f692',
          quantity: 1,
          itemTotalPrice: [
            {
              priceType: 'recurring',
              recurringChargePeriod: 'month',
              recurringChargePeriodLength: 1,
              price: {
                dutyFreeAmount: { unit: 'USD', value: 39.9 },
                taxIncludedAmount: { unit: 'USD', value: 39.9 },
              },
              priceAlteration: [
                {
                  applicationDuration: 3,
                  description: 'Starter Plan Alt',
                  name: 'Starter Plan Alt',
                  priceType: 'discount',
                  priority: 0,
                  recurringChargePeriod: 'month',
                  price: {
                    percentage: 15,
                    dutyFreeAmount: { unit: 'USD' },
                    taxIncludedAmount: { unit: 'USD' },
                  },
                },
              ],
            },
          ],
          action: 'add',
          cartItem: [],
          cartItemRelationship: [],
          itemPrice: [
            {
              description: 'Unlimited Plan\n',
              name: 'Unlimited Plan',
              priceType: 'recurring',
              recurringChargePeriod: 'month',
              recurringChargePeriodLength: 1,
              price: {
                dutyFreeAmount: { unit: 'USD', value: 39.9 },
                taxIncludedAmount: { unit: 'USD', value: 39.9 },
              },
              priceAlteration: [
                {
                  applicationDuration: 3,
                  description: 'Starter Plan Alt',
                  name: 'Starter Plan Alt',
                  priceType: 'discount',
                  priority: 0,
                  recurringChargePeriod: 'month',
                  price: {
                    percentage: 15,
                    dutyFreeAmount: { unit: 'USD' },
                    taxIncludedAmount: { unit: 'USD' },
                  },
                },
              ],
              productOfferingPrice: {
                id: '688b4dc0146552dddf3418f7',
                href: 'https://productcatalog.ppe.amdocs-dbs.cloud/productOfferingPrice/688b4dc0146552dddf3418f7:(version=1)',
                name: 'Unlimited Plan',
                '@type': 'ProductOfferingPriceRef',
                '@referredType': 'ProductOfferingPriceRef',
              },
            },
          ],
          product: {
            id: '5087a2ee-8628-e888-6bd7-af56b6f78457',
            isBundle: false,
            productCharacteristic: [
              { name: 'Cloud Storage', value: 'Dropbox' },
              {
                name: 'Agent',
                valueType: 'object',
                value: {
                  id: '94e87448-c0d1-70ca-9375-009e14c0c8d9',
                  name: 'Haya.Mazor@amdocs.com',
                },
              },
            ],
            product: [],
            realizingResource: [],
            productPrice: [
              {
                description: 'Unlimited Plan\n',
                name: 'Unlimited Plan',
                priceType: 'recurring',
                recurringChargePeriod: 'month',
                price: {
                  dutyFreeAmount: { unit: 'USD', value: 39.9 },
                  taxIncludedAmount: { unit: 'USD', value: 39.9 },
                },
                productOfferingPrice: {
                  id: '688b4dc0146552dddf3418f7',
                  href: 'https://productcatalog.ppe.amdocs-dbs.cloud/productOfferingPrice/688b4dc0146552dddf3418f7:(version=1)',
                  name: 'Unlimited Plan',
                  '@type': 'ProductOfferingPriceRef',
                  '@referredType': 'ProductOfferingPriceRef',
                },
                productPriceAlteration: [
                  {
                    applicationDuration: 3,
                    description: 'Starter Plan Alt',
                    name: 'Starter Plan Alt',
                    priceType: 'discount',
                    priority: 0,
                    recurringChargePeriod: 'month',
                    price: {
                      percentage: 15,
                      dutyFreeAmount: { unit: 'USD' },
                      taxIncludedAmount: { unit: 'USD' },
                    },
                  },
                ],
              },
            ],
            '@type': 'ProductRefOrValue',
          },
          productOffering: {
            id: '67ae551c1b8cc7933283be75',
            href: 'https://productcatalog.ppe.amdocs-dbs.cloud/productOffering/67ae551c1b8cc7933283be75:(version=4)',
            name: 'Unlimited Plan',
          },
          status: 'active',
          itemTerm: [],
          note: [],
        },
      ],
      cartTotalPrice: [
        {
          priceType: 'recurring',
          recurringChargePeriod: 'month',
          recurringChargePeriodLength: 1,
          price: {
            dutyFreeAmount: { unit: 'USD', value: 39.9 },
            taxIncludedAmount: { unit: 'USD', value: 39.9 },
          },
          priceAlteration: [
            {
              applicationDuration: 3,
              description: 'Starter Plan Alt',
              name: 'Starter Plan Alt',
              priceType: 'discount',
              priority: 0,
              recurringChargePeriod: 'month',
              price: {
                percentage: 15,
                dutyFreeAmount: { unit: 'USD' },
                taxIncludedAmount: { unit: 'USD' },
              },
            },
          ],
        },
      ],
      relatedParty: [
        {
          id: '6942ac1c205e17910fe0f9fb',
          href: 'https://party-management.ppe.amdocs-dbs.cloud/individual/6942ac1c205e17910fe0f9fb',
          name: 'lilach zacharias',
          '@referredType': 'Individual',
        },
      ],
      validFor: {
        endDateTime: '2026-04-07T21:44:24.328Z',
        startDateTime: '2026-01-07T21:44:24.328Z',
      },
      '@type': 'ShoppingCart',
      contactMedium: [],
      __v: 0,
    },
    auditMetadata: {
      channelId: 'web-channel',
      callerType: 'USER',
      principalId: 'user-123',
    },
  },
  context: {
    domain: 'commerce',
    version: '3.0',
  },
};

export const PRODUCT_ORDER_CREATE_EVENT = {
  eventId: '144840f9-8c9c-4476-9300-13faa743df94',
  eventTime: '2026-01-25T07:59:33.719628+00:00',
  eventType: 'ProductOrderCreateEvent',
  tenantId: '67a49e8ded4ad64d09a252b2',
  event: {
    productOrder: {
      id: '47330',
      orderDate: '2026-01-25T07:59:20.061Z',
      state: 'acknowledged',
      productOrderItem: [
        {
          id: 'b537dbc7-13ac-4604-9f3c-6fb8586150a2',
          quantity: 1,
          action: 'delete',
          product: {
            id: 'f8b581af-a687-1d17-474c-ce24f6e36dae',
            productCharacteristic: [
              {
                name: 'Agent',
                value: {
                  id: 'b4d8c408-f0b1-7068-d4f2-e51272ac89b2',
                  name: 'Haya.Hussein@amdocs.com',
                },
              },
            ],
            product: [],
            '@type': 'ProductRefOrValue',
            realizingResource: [],
            productPrice: [],
            agreement: [],
            place: [],
            productRelationship: [],
            productTerm: [],
            realizingService: [],
            relatedParty: [],
            productOrderItem: [],
          },
          productOrderItem: [],
          productOrderItemRelationship: [
            {
              id: '4d8f2b45-eb58-b0f6-f999-75216555a431',
              relationshipType: 'swapped by',
            },
          ],
          state: 'acknowledged',
          itemPrice: [],
          itemTerm: [],
          itemTotalPrice: [],
          payment: [],
          qualification: [],
          characteristic: [],
          note: [],
        },
        {
          id: '4d8f2b45-eb58-b0f6-f999-75216555a431',
          quantity: 1,
          action: 'add',
          product: {
            id: 'd1fd80ab-31e3-6356-56f7-8c684dc3406bhaya',
            isBundle: false,
            productCharacteristic: [],
            product: [],
            realizingResource: [
              {
                id: '67c1b82054a0edfd4c55566f',
                href: 'https://resource-inventory-management.ppe.amdocs-dbs.cloud/resource/67c1b82054a0edfd4c55566f',
                name: 'MSISDN Resource',
                value: '205000601',
                '@type': 'MSISDN',
                '@referredType': 'MSISDN',
              },
            ],
            '@type': 'ProductRefOrValue',
            billingAccount: {
              id: '6942ac22d4990d9f2a789c76',
              href: 'https://account-management.ppe.amdocs-dbs.cloud/billingAccount/6942ac22d4990d9f2a789c76',
              name: 'lilach zacharias',
            },
            productPrice: [],
            agreement: [],
            place: [],
            productRelationship: [],
            productTerm: [],
            realizingService: [],
            relatedParty: [],
            productOrderItem: [],
          },
          productOffering: {
            id: '67b31f3a515ea0a6744995b5',
            href: 'https://productcatalog.ppe.amdocs-dbs.cloud/productOffering/67c7dbdb9d08e14fc852276a:(version=15)',
            name: 'Light Traveller',
          },
          productOrderItem: [],
          productOrderItemRelationship: [],
          state: 'acknowledged',
          itemPrice: [],
          itemTerm: [],
          itemTotalPrice: [],
          payment: [],
          qualification: [],
          characteristic: [],
          note: [],
        },
      ],
      relatedParty: [
        {
          id: '6942ac1c205e17910fe0f9fb',
          href: 'https://party-management.ppe.amdocs-dbs.cloud/individual/6942ac1c205e17910fe0f9fb',
          '@referredType': 'Individual',
        },
      ],
      _id: '6975cd58178229d0c82a68c3',
      orderTotalPrice: [],
      orderTerm: [],
      note: [],
      agreement: [],
      channel: [],
      payment: [],
      productOfferingQualification: [],
      quote: [],
    },
    auditMetadata: {
      channelId: null,
      callerType: 'user',
      principalId: '94e87448-c0d1-70ca-9375-009e14c0c8d9',
    },
  },
  context: {
    domain: 'commerce',
    version: '3.0',
  },
};
