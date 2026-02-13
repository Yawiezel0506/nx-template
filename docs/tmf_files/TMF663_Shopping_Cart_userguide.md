},
{
"id": "88",
"author": "Jack Smith",
"date": "2022-05-28T12:02:41.791Z",
"text": "Please wrap with double bag",
"@type": "Note"
}
],
"product": {
"name": "Talk Simple 25",
"@type": "Product",
"productCharacteristic": [
{
"name": "TEL_MSISDN",
"valueType": "string",
"value": "415 279 7439",
"@type": "StringCharacteristic"
}
],
"relatedParty": [
{
"role": "member",
"@type":"RelatedPartyOrPartyRole",
"partyOrPartyRole" :
{
"id": "9866",
"href": "https://mycsp.com:8080/tmf-
api/partyManagement/v5/individual/9866",
"name": "Sandy Smith",
"@type": "PartyOrPartyRole",
"@referredType": "Individual"
}
}
]
},
"productOffering": {
"id": "142456",
"href": "https://mycsp.com:8080/tmf-
api/productCatalogManagement/v5/productOffering/142456",
"name": "Talk Simple 25",
"@referredType": "ProductOffering",
"@type": "ProductOfferingRef"
}
}
}
]
Response
200
{
"id": "1203",
"href": "https://host:port/shoppingCart/v5/shoppingCart/1203",
"@type": "ShoppingCart",
"cartItem": [
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 93
{
"id": "1203-100",
"action": "add",
"quantity": 1,
"status": "active",
"@type":"CartItem",
"itemTotalPrice": [
{
"description": "Total Recurring Price.",
"name": "Monthly Price",
"priceType": "recurring",
"recurringChargePeriod": "month",
"@type": "CartPrice",
"price": {
"taxRate": 10,
"dutyFreeAmount": {
"unit": "EUR",
"value": 29
},
"taxIncludedAmount": {
"unit": "EUR",
"value": 31.9
},
"@type": "Price"
},
"priceAlteration": [
{
"@type": "PriceAlteration",
"applicationDuration": 3,
"description": "First 3 month get 50% off",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"price": {
"percentage": 50,
"@type": "Price"
}
}
]
}
],
"itemPrice": [
{
"description": "Total Recurring Price.",
"name": "Monthly Price",
"priceType": "recurring",
"recurringChargePeriod": "month",
"@type": "CartPrice",
"price": {
"taxRate": 10,
"dutyFreeAmount": {
"unit": "EUR",
"value": 29
},
"taxIncludedAmount": {
"unit": "EUR",
"value": 31.9
},
"@type": "Price"
},
"priceAlteration": [
{
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 94
"@type": "PriceAlteration",
"applicationDuration": 3,
"description": "First 3 month get 50% off",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"price": {
"percentage": 50,
"@type": "Price"
}
}
],
"productOfferingPrice": {
"id": "1788",
"href": "https://mycsp.com:8080/tmf-
api/productCatalogManagement/v5/productOfferingPrice/1788",
"name": "Recurring Monthly Price for Talk Simple 25",
"@type": "ProductOfferingPriceRef",
"@referredType" :"ProductOfferingPrice"
}
}
],
"itemTerm": [
{
"description": "Tariff plan 12 Months commitment",
"name": "12Months",
"@type": "CartTerm",
"duration": {
"amount": 12,
"units": "month"
}
}
],
"note": [
{
"id": "86",
"author": "Jack Smith",
"date": "2022-05-26T12:02:41.791Z",
"text": "note one",
"@type": "Note"
},
{
"id": "87",
"author": "Jack Smith",
"date": "2022-05-27T12:02:41.791Z",
"text": "note two",
"@type": "Note"
},
{
"id": "88",
"author": "Jack Smith",
"date": "2022-05-28T12:02:41.791Z",
"text": "Please wrap with double bag",
"@type": "Note"
}
],
"product": {
"name": "Talk Simple 25",
"relatedParty": [
{
"role": "member",
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 95
"@type": "RelatedPartyOrPartyRole",
"partyOrPartyRole":
{
"id": "9866",
"href": "https://mycsp.com:8080/tmf-
api/partyManagement/v4/individual/9866",
"name": "Sandy Smith",
"@type": "PartyRef",
"@referredType": "Individual"
}
}
]
},
"productOffering": {
"id": "142456",
"href": "https://mycsp.com:8080/tmf-
api/productCatalogManagement/v5/productOffering/142456",
"name": "Talk Simple 25",
"@type":"ProductOfferingRef",
"@referredType" :"ProductOffering"
}
}
],
"cartTotalPrice": [
{
"description": "Total Recurring Price.",
"name": "Monthly Price",
"priceType": "recurring",
"recurringChargePeriod": "month",
"@type": "CartPrice",
"price": {
"taxRate": 10,
"dutyFreeAmount": {
"unit": "EUR",
"value": 29
},
"taxIncludedAmount": {
"unit": "EUR",
"value": 31.9
},
"@type": "Price"
},
"priceAlteration": [
{
"@type": "PriceAlteration",
"applicationDuration": 3,
"description": "Total Discount",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"price": {
"percentage": 50,
"@type": "Price"
}
}
]
}
],
"relatedParty": [
{
"role": "customer",
"@type": "RelatedPartyOrPartyRole",
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 96
"partyOrPartyRole":
{
"id": "9176",
"href": "https://mycsp.com:8080/tmf-api/partyManagement/v4/customer/9176",
"name": "Jack Smith",
"@type": "PartyRoleRef",
"@referredType": "Customer"
}
}
],
"creationDate": "2021-08-28T12:02:41.791Z",
"lastUpdateDate": "2022-01-28T12:02:41.791Z",
"validFor": {
"endDateTime": "2022-05-28T12:02:41.791Z",
"startDateTime": "2021-08-28T12:02:41.791Z"
}
}
Here's an example of a request to update a specific shoppoing cart id=1203 to deleted
cartItem id=1203-100. This example illustrating patch query json
Request
PATCH /shoppingCart/1203
Content-Type: application/json-patch-query+json
[
{ "op":"delete",
"path": "/cartItem?cartItem.id=='1203-100' "
}
]
Response
200
{
"id": "1203",
"href": "https://host:port/shoppingCart/v5/shoppingCart/1203",
"@type": "ShoppingCart",
"relatedParty": [
{
"role": "customer",
"@type": "RelatedPartyOrPartyRole",
"partyOrPartyRole":
{
"id": "9176",
"href": "https://mycsp.com:8080/tmf-api/partyManagement/v4/customer/9176",
"name": "Jack Smith",
"@type": "PartyRoleRef",
"@referredType": "Customer"
}
}
],
"creationDate": "2022-08-28T12:02:41.791Z",
"lastUpdateDate": "2023-01-28T12:02:41.791Z",
"validFor": {
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 97
"endDateTime": "2023-03-28T12:02:41.791Z",
"startDateTime": "2022-08-28T12:02:41.791Z"
}
}
Deletes a ShoppingCart
DELETE /shoppingCart/{id}
Description
This operation deletes a ShoppingCart entity.
Usage samples
Here's an example of a request to delete shopping cart
Request
DELETE /shoppingCart/1203
Content-Type: application/json
Response
204
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 98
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
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 99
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
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 100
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
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 101
Acknowledgements
Release History
Release Number Date Release led by: Description
Release 1.0 04/15/2017 Pierre Gauthier
TM Forum
pgauthier@tmforum.org
Mariano Belaunde
Orange Labs
First Release of the Document.
Release 2.0 11/06/2018 Mariano Belaunde
Orange Labs
Alignment with Guidelines 3.0
Release 4.0 09/05/2019 Jacob Avraham
Amdocs
jacoba@amdocs.com
Alginment with new schema of V4
Release 5.0 07/06/2023 Jacob Avraham
Amdocs
jacoba@amdocs.com
Alginment with new schema and
guideline of V5 with OAS3
Contributors to Document
Shopping Cart
© TM Forum 2023. All Rights Reserved. Page 102
