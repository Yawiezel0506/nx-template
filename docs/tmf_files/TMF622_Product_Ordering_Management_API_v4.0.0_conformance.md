Product Ordering Management API Conformance Profile
© TM Forum 2019. All Rights Reserved. Page 35 of 44
• Send a POST message to {apiRoot}/productOrder/ with the following contents in the BODY
{
"category": "B2Cproductorder",
"description": "Product Order illustration sample2",
"externalId": "PO-457",
"priority": "3",
"requestedCompletionDate": "2019-05-02T08:13:59.506Z",
"requestedStartDate": "2019-05-03T08:13:59.506Z",
"relatedChannel": [
{
"id": "2",
"name": "shop chanel"
}
],
"note": [
{
"id": "1",
"author": "Louise Pontus",
"date": "2019-04-30T08:13:59.509Z",
"text": "This is a TMF product order illustration"
}
],
"productOrderItem": [
{
"id": "100",
"quantity": 1,
"action": "add",
"itemPrice": [
{
"description": "Access Fee",
"name": "Access Fee",
"priceType": "nonRecurring",
"price": {
"taxRate": 0,
"dutyFreeAmount": {
"unit": "EUR",
"value": 0.99
},
"taxIncludedAmount": {
"unit": "EUT",
"value": 0.99
}
}
}
],
"payment": [
{
"id": "8963",
Product Ordering Management API Conformance Profile
© TM Forum 2019. All Rights Reserved. Page 36 of 44
"href": "https://host:port/paymentManagement/v1/cashPayment/8963",
"name": "Cash payment for access fee",
"@type": "CashPayment",
"@referredType": "Payment"
}
],
"product": {
"isBundle": false,
"productCharacteristic": [
{
"name": "TEL_MSISDN",
"valueType": "string",
"value": "415 420 0169"
}
],
"productSpecification": {
"id": "14307",
"href":
"https://host:port/productCatalogManagement/v4/productSpecification/14307",
"name": "Mobile Telephony",
"version": "1",
"@type": "ProductSpecification"
}
},
"productOffering": {
"id": "14305",
"href": "https://host:port/productCatalogManagement/v4/productOffering/14305",
"name": "TMF Mobile Telephony"
},
"@type": "ProductOrderItem"
}
],
"relatedParty": [
{
"id": "456-dd-df45",
"href": "https://host:port/partyManagement/v4/individual/456-dd-df45",
"name": "Joe Doe",
"role": "Seller",
"@referredType": "Individual",
"@type": "relatedParty"
},
{
"id": "54jj-98j6",
"href": "https://host:port/partyRoleManagement/v4/customer/54jj-98j6",
"name": "Louise Pontus",
"@referredType ": "Customer",
"@type": "relatedParty
}
],
Product Ordering Management API Conformance Profile
© TM Forum 2019. All Rights Reserved. Page 37 of 44
"@type": "ProductOrder"
}
• Wait for a response from the server with the following characteristics

- Response Code 201-Created
- Include a location header in the body set to /{apiRoot}/productOrder/{IDPO2} where {IDPO2} indicates
  the identifier assigned by the server to the new ProductOrder resource
- The response message includes all mandatory parameters (including orderDate and state that were not
  sent in the original request)
- The body of the response matches the values set in the original request
  • Send a GET message to /{apiRoot}/productOrder/{IDPO2}
  • Wait for a response from the server with the following characteristics
- Response Code 200-OK
- The body of the response includes one ProductOrder resource with ID set to {IDPO2}, the same
  identifier as assigned by the server to the new resource created
- The response message includes all mandatory parameters
- The body of the response for the resource with identifier {IDPO2} matches the values set in the original
  request
  TC_ProductOrder_N3 – Search for ProductOrder with specific characteristics
  • Send a GET message to /{apiRoot}/productOrder?category=B2Cproductorder
  • Wait for a response from the server with the following characteristics
- Response Code 200-OK
- The body of the response includes at least two ProductOrder resources referring to {IDPO1} and
  {IDPO2}
- The body of the response for the resource with each identifier matches the values in the corresponding
  original request
  • Send a GET message to /{apiRoot}/productOrder?priority=1&category=B2Cproductorder
  Product Ordering Management API Conformance Profile
  © TM Forum 2019. All Rights Reserved. Page 38 of 44
  • Wait for a response from the server with the following characteristics
- Response Code 200-OK
- The body of the response includes one ProductOrder resource referring to {IDPO1} and there is no
  reference to ProductOrder resource {IDPO2}
- The response message includes all mandatory parameters
- The body of the response for the resource with identifier {IDPO1} matches the values in the original
  request
  • Send a GET message to /{apiRoot}/productOrder?externalId=PO-457
  • Wait for a response from the server with the following characteristics
- Response Code 200-OK
- The body of the response includes one ProductOrder resource referring to {IDPO2} and there is no
  reference to ProductOrder resource {IDPO1}
- The response message includes all mandatory parameters
- The body of the response for the resource with identifier {IDPO2} matches the values in the original
  request
  TC_ProductOrder_N4 – Filtered retrieval of ProductOrder
  • Send a GET message to /{apiRoot}/productOrder/{IDPO2}?fields=id,href,externalId, priority,state
  • Wait for a response from the server with the following characteristics
- Response Code 200-OK
- The body of the response includes one ProductOrder resource referring to {IDPO2} and
  including only attributes id,href,externalId, priority and state:
  {
  "id": "30002",
  "href": "https://host:port/productOrderingManagement/v4/productOrder/30002",
  "externalId": "PO-457",
  "priority": "1",
  Product Ordering Management API Conformance Profile
  © TM Forum 2019. All Rights Reserved. Page 39 of 44
  "state": "acknowledged"
  }
  • Send a GET message to /{apiRoot}/productOrder/{IDPO1}?fields= id, state,
  orderItem.id,orderItem.state,orderItem.action
  • Wait for a response from the server with the following characteristics
- Response Code 200-OK
- The body of the response includes one ProductOrder resource referring to {IDPO1} and including only
  attributes id, state, and an array of order item with attributes: id, state, and action matching the
  values in the original request:
  {
  "id": "30001",
  "productOrderItem": [
  {
  "id": "100",
  "action": "add",
  "state": "acknowledged",
  },
  {
  "id": "110",
  "action": "add",
  "state": "acknowledged",
  },
  {
  "id": "120",
  "action": "add",
  "state": "acknowledged",
  },
  {
  "id": "130",
  "action": "add",
  "state": "acknowledged",
  }
  ],
  "state": "acknowledged",
  }
  Product Ordering Management API Conformance Profile
  © TM Forum 2019. All Rights Reserved. Page 40 of 44
  Notice that this test case is using parameters ”state”, ”id”, “orderItem.id”, ”orderItem.state” and ”
  orderItem.action” to filter the data included in the response but any other parameter could be
  used
  TC_ProductOrder_N5 – Filtered Search and Filtered data response
  • Send a GET message to /{apiRoot}/productOrder?externalId= PO-456&fields=id,state,category,
  description
  • Wait for a response from the server with the following characteristics
- Response Code 200-OK
- The body of the response includes one ProductOrder resource referring to {IDPO1} and there
  is no reference to ProductOrder resource {IDPO2}
- The body of the response for the resource includes only attributes id, state and category
  matching the values in the corresponding original request:
  {
  "id": "30001",
  "category": "B2Cproductorder",
  "description": "Product Order illustration sample",
  "state": "acknowledged",
  }
  Notice that this test case is using the parameters id,state,category, and description to filter the
  data included in the response but any other parameter could be used
  Error Scenarios
  TC_ProductOrder_E1 – Unknown ProductOrder identifier
  • Send a GET message to /{apiRoot}/productOrder/{IDPO3}, where {IDPO3} does not match any of
  the identifiers previously created in the server
  • Wait for a response from the server with the following characteristics
- Response Code 404-Not Found
  Product Ordering Management API Conformance Profile
  © TM Forum 2019. All Rights Reserved. Page 41 of 44
  TC_ProductOrder_E2 – Invalid Request – unexpecting parameter
  • Send a POST message to {apiRoot}/ProductOrder/ with the following contents in the BODY.
  {
  "category": "B2Cproductorder",
  "description": "Product Order illustration sample2",
  "externalId": "PO-457",
  "priority": "3",
  "requestedCompletionDate": "2019-05-02T08:13:59.506Z",
  "requestedStartDate": "2019-05-03T08:13:59.506Z",
  "state": "acknowledged",
  "expectedcompletionDate": "2019-05-03T08:13:59.506Z",
  "productOrderItem": [
  {
  "id": "100",
  "quantity": 1,
  "action": "add",
  "product": {
  "isBundle": false,
  "productCharacteristic": [
  {
  "name": "TEL_MSISDN",
  "valueType": "string",
  "value": "415 420 0169"
  }
  ],
  "productSpecification": {
  "id": "14307",
  "href":
  "https://host:port/productCatalogManagement/v4/productSpecification/14307",
  "name": "Mobile Telephony",
  "version": "1",
  "@type": "ProductSpecification"
  }
  },
  "productOffering": {
  "id": "14305",
  "href": "https://host:port/productCatalogManagement/v4/productOffering/14305",
  "name": "TMF Mobile Telephony"
  },
  "@type": "ProductOrderItem",
  "state": "acknowledged"
  }
  ],
  "relatedParty": [
  {
  Product Ordering Management API Conformance Profile
  © TM Forum 2019. All Rights Reserved. Page 42 of 44
  "id": "54jj-98j7",
  "href": "https://host:port/partyRoleManagement/v4/customer/54jj-98j7",
  "name": "Jermemy Pontus",
  "@type": "RelatedParty",
  "@referredType": "Customer"
  }
  ],
  "@type": "ProductOrder"
  }
  Notice that this request features unaccepting parameters as state, orderItem.state and
  expectedCompletionDate.
  • Wait for an error response from the server indicating the unexpected parameters in the request
  TC_ProductOrder_E3 – Invalid Request – Missing parameter mandatory in context
  • Send a POST message to {apiRoot}/productOrder/ with the following contents in the BODY.
  {
  "category": "B2Cproductorder",
  "description": "Product Order illustration sample2",
  "externalId": "PO-459",
  "priority": "3",
  "requestedCompletionDate": "2019-05-02T08:13:59.506Z",
  "requestedStartDate": "2019-05-03T08:13:59.506Z",
  "productOrderItem": [
  {
  "id": "100",
  "quantity": 1,
  "action": "add",
  "product": {
  "isBundle": false,
  "productSpecification": {
  "name": "Mobile Telephony"
  }
  },
  "productOffering": {
  "name": "TMF Mobile Telephony"
  },
  "@type": "ProductOrderItem"
  }
  ],
  "@type": "ProductOrder"
  }
  Notice that this request is missing a service specification id in the order item described.
  Product Ordering Management API Conformance Profile
  © TM Forum 2019. All Rights Reserved. Page 43 of 44
  • Wait for an error response from the server indicating the mandatory parameter is missing in the
  request
  Product Ordering Management API Conformance Profile
  © TM Forum 2019. All Rights Reserved. Page 44 of 44
