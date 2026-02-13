import { Money, TaxItem } from '../tmf-common';

/**
 * Tax status enum for tax calculation requests.
 */
export enum TaxStatus {
  QUOTE = 'Quote',
  ACTIVE = 'Active',
  POSTED = 'Posted',
}

/**
 * Address structure for tax calculation.
 */
export interface TaxAddress {
  city?: string;
  street1?: string;
  stateOrProvince?: string;
  postCode?: string;
  country?: string;
}

/**
 * Price format for tax calculation requests.
 * Based on ProductOfferingPrice but with isInclusive as required by tax gateway.
 */
export interface TaxGatewayPrice {
  id?: string;
  href?: string;
  name?: string;
  description?: string;
  priceType?: string;
  recurringChargePeriodType?: string;
  recurringChargePeriodLength?: number;
  price?: Money;
  tax?: Pick<TaxItem, 'taxCategory'>[];
  isInclusive: boolean;
  '@type'?: string;
  '@baseType'?: string;
  '@schemaLocation'?: string;
  '@referredType'?: string;
}

/**
 * Minimal price request format for tax calculation.
 * Only requires the tax field with taxCategory.
 */
export interface TaxGatewayPriceRequest {
  tax: Pick<TaxItem, 'taxCategory'>[];
}

/**
 * Price format returned from tax calculation.
 * Contains calculated tax information.
 */
export interface TaxGatewayResultPrice {
  id?: string;
  href?: string;
  name?: string;
  description?: string;
  priceType?: string;
  recurringChargePeriodType?: string;
  recurringChargePeriodLength?: number;
  price?: Money;
  tax?: TaxItem[];
  isInclusive?: boolean;
  '@type'?: string;
  '@baseType'?: string;
  '@schemaLocation'?: string;
  '@referredType'?: string;
}

/**
 * Tax gateway calculation request payload.
 */
export interface TaxGatewayPayload {
  appName: string;
  prices: TaxGatewayPrice[];
  address: TaxAddress;
  status: TaxStatus;
  invoiceNumber: string;
}

/**
 * Tax gateway calculation response.
 */
export interface TaxGatewayResponse {
  prices: TaxGatewayResultPrice[];
}
