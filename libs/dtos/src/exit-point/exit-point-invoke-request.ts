export class ExitPointInvokeRequest {
  eventType: string;
  payload: Payload;
  caller: Caller;
  callbackType: CallbackType;
}

export class Payload {
  old?: Record<string, unknown> | null;
  new?: Record<string, unknown> | null;
}

export class Caller {
  principalId: string;
  callerType: string;
}

export enum CallbackType {
  SHOPPING_CART_VALIDATION = 'shoppingCartValidation',
  PRODUCT_ORDER_VALIDATION = 'productOrderValidation',
}

//TODO temp have a dedicated callback type for commerce 3
