},
"priceAlteration": [
{
"applicationDuration": 3,
"description": "20% for first 3 months",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"@type": "PriceAlteration",
"price": {
"percentage": 20,
"taxRate": 0,
"@type": "Price"
}
}
]
}
],
"itemTerm": [
{
"description": "Tariff plan 12 Months commitment",
"name": "12Months",
"@type": "OrderTerm",
"duration": {
"amount": 12,
"units": "month",
"@type": "Duration"
}
}
],
"product": {
"isBundle": false,
"@type": "Product",
"productSpecification": {
"id": "14395",
"href":
"https://host:port/productCatalogManagement/v5/productSpecification/14395",
"name": "TMF Tariff plan",
"version": "1",
"@type": "ProductSpecificationRef"
}
},
"productOffering": {
"id": "14344",
"href":
"https://host:port/productCatalogManagement/v5/productOffering/14344",
"name": "TMF Tariff Plan",
"@type": "ProductOfferingRef"
},
"productOrderItemRelationship": [
{
"id": "110",
"relationshipType": "reliesOn",
"@type": "OrderItemRelationship"
}
],
"state": "completed",
"@type": "ProductOrderItem"
},
{
"id": "130",
"quantity": 1,
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 146
"action": "add",
"product": {
"isBundle": false,
"@type": "Product",
"productCharacteristic": [
{
"name": "CoverageOptions",
"id": "Char7",
"@type": "StringCharacteristic",
"value": "National",
"valueType": "string"
}
],
"productSpecification": {
"id": "14353",
"href":
"https://host:port/productCatalogManagement/v5/productSpecification/14353",
"name": "Coverage",
"version": "1",
"@type": "ProductSpecificationRef"
}
},
"productOffering": {
"id": "14354",
"href":
"https://host:port/productCatalogManagement/v5/productOffering/14354",
"name": "Coverage Options",
"@type": "ProductOfferingRef"
},
"productOrderItemRelationship": [
{
"id": "110",
"relationshipType": "reliesOn",
"@type": "OrderItemRelationship"
}
],
"state": "completed",
"@type": "ProductOrderItem"
}
],
"relatedParty": [
{
"role": "Seller",
"partyOrPartyRole": {
"id": "456-dd-df45",
"href": "https://host:port/partyManagement/v5/individual/456-dd-df45",
"name": "Joe Doe",
"@type": "PartyRef",
"@referredType": "Individual"
},
"@type": "RelatedPartyRefOrPartyRoleRef"
},
{
"role": "Customer",
"partyOrPartyRole": {
"id": "ff55-hjy4",
"href": "https://host:port/partyRoleManagement/v5/customer/ff55-hjy4",
"name": "Jean Pontus",
"@type": "PartyRoleRef",
"@referredType": "Customer"
},
"@type": "RelatedPartyRefOrPartyRoleRef"
}
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 147
],
"state": "completed",
"@type": "ProductOrder"
}
Deletes a ProductOrder
DELETE /productOrder/{id}
Description
This operation deletes a ProductOrder entity.
Usage samples
Here's an example of a request for deleting a product order.
Request
DELETE /productOrder/87g-8tt
Content-Type: application/json
Response
204
Operations on CancelProductOrder
List or find CancelProductOrder objects
GET /cancelProductOrder?fields=...
Description
This operation list CancelProductOrder entities. Attribute selection is enabled for all first level
attributes. Filtering may be available depending on the compliance level supported by an
implementation.
Usage samples
Retrieve a list of CancelProductOrder(s)
Request
GET /cancelProductOrder
Content-Type: application/json
Response
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 148
200
[
{
"id": "789-fsds5-kjp",
"href": "https://host:port/productOrderingManagement/v5/cancelProductOrder/789-
fsds5-kjp",
"cancellationReason": "Duplicate order",
"creationDate": "2019-04-30T08:13:59.506Z",
"requestedCancellationDate": "2021-08-30T09:14:46.145Z",
"productOrder": {
"id": "45f-98f-ss45",
"href": "https://host:port/productOrderingManagement/v5/productOrder/45f-98f-
ss45",
"@referredType": "ProductOrder",
"@type": "ProductOrderRef"
},
"state": "done",
"@type": "CancelProductOrder"
}
]
Retrieve a list of CancelProductOrder(s) with filter selection.
Request
GET /cancelProductOrder?fields=@type,id,productOrder
Content-Type: application/json
Response
200
[
{
"id": "6987",
"productOrder": {
"id": "45f-98f-ss45",
"href": "https://host:port/productOrderingManagement/v5/productOrder/45f-
98f-ss45",
"@type": "ProductOrderRef"
},
"@type": "CancelProductOrder"
},
{
"id": "7412",
"productOrder": {
"id": "45f-789-sdre",
"href": "https://host:port/productOrderingManagement/v5/productOrder/45f-
789-sdre",
"@type": "ProductOrderRef"
},
"@type": "CancelProductOrder"
},
{
"id": "3214",
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 149
Creates a CancelProductOrder
POST /cancelProductOrder?fields=...
Description
This operation creates a CancelProductOrder entity.
Mandatory Attributes
Mandatory Attributes Rule
productOrder
productOrder.@type
@type
Usage samples
Creation of a new CancelProductOrder with POST operation
Request
POST /cancelProductOrder
Content-Type: application/json
{
"cancellationReason": "Duplicate order",
"requestedCancellationDate": "2021-08-30T09:14:46.145Z",
"productOrder": {
"id": "45f-98f-ss45",
"@referredType": "ProductOrder",
"@type": "ProductOrderRef"
},
"@type": "CancelProductOrder"
}
Response
201
{
"id": "789-fsds5-kjp",
"href": "https://host:port/productOrderingManagement/v5/cancelProductOrder/789-
fsds5-kjp",
"cancellationReason": "Duplicate order",
"creationDate": "2019-04-30T08:13:59.506Z",
"requestedCancellationDate": "2021-08-30T09:14:46.145Z",
"productOrder": {
"id": "45f-98f-ss45",
"href": "https://host:port/productOrderingManagement/v5/productOrder/45f-98f-
ss45",
"@referredType": "ProductOrder",
"@type": "ProductOrderRef"
},
"state": "done",
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 151
"@type": "CancelProductOrder"
}
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 152
API NOTIFICATIONS
For every single of operation on the entities use the following templates and provide sample
REST notification POST calls.
It is assumed that the Pub/Sub uses the Register and UnRegister mechanisms described in
the REST Guidelines reproduced below.
Register listener
POST /hub
Description
Sets the communication endpoint address the service instance must use to deliver
information about its health state, execution state, failures and metrics. Subsequent POST
calls will be rejected by the service if it does not support multiple listeners. In this case
DELETE /api/hub/{id} must be called before an endpoint can be created again.
Behavior
Returns HTTP/1.1 status code 204 if the request was successful.
Returns HTTP/1.1 status code 409 if request is not successful.
Usage Samples
Here’s an example of a request for registering a listener.
Request
POST /api/hub
Accept: application/json
{
"callback": "http://in.listener.com"
}
Response
201
Content-Type: application/json
Location: /api/hub/42
{
"id":"42",
"callback": "http://in.listener.com",
"query":""
}
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 153
Unregister listener
DELETE /hub/{id}
Description
Clears the communication endpoint address that was set by creating the Hub..
Behavior
Returns HTTP/1.1 status code 204 if the request was successful.
Returns HTTP/1.1 status code 404 if the resource is not found.
Usage Samples
Here’s an example of a request for un-registering a listener.
Request
DELETE /api/hub/42
Accept: application/json
Response
204
Publish Event to listener
POST /client/listener
Description
Clears the communication endpoint address that was set by creating the Hub.
Provides to a registered listener the description of the event that was raised. The
/client/listener url is the callback url passed when registering the listener.
Behavior
Returns HTTP/1.1 status code 201 if the service is able to set the configuration.
Usage Samples
Here’s an example of a notification received by the listener. In this example “EVENT TYPE”
should be replaced by one of the notification types supported by this API (see Notification
resources Models section) and EVENT BODY refers to the data structure of the given
notification type.
Request
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 154
POST /client/listener
Accept: application/json
{
"event": {
EVENT BODY
},
"eventType": "EVENT_TYPE"
}
Response
201
For detailed examples on the general TM Forum notification mechanism, see the TMF REST
Design Guidelines.
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 155
Acknowledgements
Release History
Release
Number
Date Release led by: Description
Contributors to Document
ProductOrdering
© TM Forum 2024. All Rights Reserved. Page 156
