import { BaseAuthContext } from '@commerce/auth';
import { ProductOfferingClient } from '@commerce/connectX-gateway';
import { ProductOffering, ProductOfferingRef } from '@commerce/dtos';

import {
  OFFER_TYPE_ACTION,
  PRODUCT_ACTION_CHAR_NAME,
  REACTIVATE_ACCOUNT_VALUE,
} from './constants';

export const isReactivateAccountActionOffer = async (
  productOfferingClient: ProductOfferingClient,
  authContext: BaseAuthContext,
  offeringRef: ProductOfferingRef,
): Promise<boolean> => {
  const productOffering: ProductOffering =
    await productOfferingClient.getProductOfferingByRef(
      authContext,
      offeringRef,
    );
  if (!productOffering) return false;
  if (productOffering.offerType !== OFFER_TYPE_ACTION) return false;

  const productActionUse = (productOffering.prodSpecCharValueUse || []).find(
    (specCharUse) => specCharUse.name === PRODUCT_ACTION_CHAR_NAME,
  );
  if (!productActionUse?.productSpecCharacteristicValue?.length) return false;

  const hasReactivateAccount =
    productActionUse.productSpecCharacteristicValue.some(
      (charValueSpec) => charValueSpec.value === REACTIVATE_ACCOUNT_VALUE,
    );
  return hasReactivateAccount;
};
