Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 49 of 58
"value": 29
},
"taxIncludedAmount": {
"unit": "EUR",
"value": 31.9
}
},
"priceAlteration": [
{
"applicationDuration": 3,
"description": "Total Discount",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"price": {
"percentage": 50
}
}
]
}
],
"relatedParty": [
{
"id": "9176",
"href": "https://mycsp.com:8080/tmf-api/partyManagement/v4/customer/9176",
"name": "Jack Smith",
"role": "customer",
"@referredType": "Customer"
}
],
"validFor": {
"endDateTime": "2019-05-28T12:02:41.791Z",
"startDateTime": "2019-08-28T12:02:41.791Z"
}
}
Here's an example of a request for updating a shoppoing cart - add note to shopping cart item. This example
illustrating patch json
Request
PATCH /tmf-api/shoppingCart/v4/shoppingCart/1203
Content-Type: json-patch+json
[
{
"op": "add",
"path": "/cartItem/1203-100/note",
"value": {
"author": "Jack Smith",
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 50 of 58
"text": "Please wrap with double bag"
}
}
]
Response
200
{
"id": "1203",
"href": "https://host:port/shoppingCart/v4/shoppingCart/1203",
"cartItem": [
{
"id": "1203-100",
"action": "add",
"quantity": 1,
"status": "active",
"ItemTotalPrice": [
{
"description": "Total Recurring Price.",
"name": "Monthly Price",
"priceType": "recurring",
"recurringChargePeriod": "month",
"price": {
"taxRate": 10,
"dutyFreeAmount": {
"unit": "EUR",
"value": 29
},
"taxIncludedAmount": {
"unit": "EUR",
"value": 31.9
}
},
"priceAlteration": [
{
"applicationDuration": 3,
"description": "First 3 month get 50% off",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"price": {
"percentage": 50
}
}
]
}
],
"itemPrice": [
{
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 51 of 58
"description": "Total Recurring Price.",
"name": "Monthly Price",
"priceType": "recurring",
"recurringChargePeriod": "month",
"price": {
"taxRate": 10,
"dutyFreeAmount": {
"unit": "EUR",
"value": 29
},
"taxIncludedAmount": {
"unit": "EUR",
"value": 31.9
}
},
"priceAlteration": [
{
"applicationDuration": 3,
"description": "First 3 month get 50% off",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"price": {
"percentage": 50
}
}
],
"productOfferingPrice": {
"id": "1788",
"href": "https://mycsp.com:8080/tmf-api/productCatalogManagement/v4/productOfferingPrice/1788",
"name": "Recurring Monthly Price for Talk Simple 25"
}
}
],
"itemTerm": [
{
"description": "Tariff plan 12 Months commitment",
"name": "12Months",
"duration": {
"amount": 12,
"units": "month"
}
}
],
"note": [
{
"id": "88",
"author": "Jack Smith",
"date": "2019-05-28T12:02:41.791Z",
"text": "Please wrap with double bag"
}
],
"product": {
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 52 of 58
"isBundle": false,
"isRef": false,
"name": "Talk Simple 25",
"relatedParty": [
{
"id": "9866",
"href": "https://mycsp.com:8080/tmf-api/partyManagement/v4/individual/9866",
"name": "Sandy Smith",
"role": "member",
"@referredType": "Individual"
}
]
},
"productOffering": {
"id": "142456",
"href": "https://mycsp.com:8080/tmf-api/productCatalogManagement/v4/productOffering/142456",
"name": "Talk Simple 25"
}
}
],
"cartTotalPrice": [
{
"description": "Total Recurring Price.",
"name": "Monthly Price",
"priceType": "recurring",
"recurringChargePeriod": "month",
"price": {
"taxRate": 10,
"dutyFreeAmount": {
"unit": "EUR",
"value": 29
},
"taxIncludedAmount": {
"unit": "EUR",
"value": 31.9
}
},
"priceAlteration": [
{
"applicationDuration": 3,
"description": "Total Discount",
"name": "WelcomeDiscount",
"priceType": "recurring",
"priority": 1,
"recurringChargePeriod": "month",
"price": {
"percentage": 50
}
}
]
}
],
"relatedParty": [
{
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 53 of 58
"id": "9176",
"href": "https://mycsp.com:8080/tmf-api/partyManagement/v4/customer/9176",
"name": "Jack Smith",
"role": "customer",
"@referredType": "Customer"
}
],
"validFor": {
"endDateTime": "2019-05-28T12:02:41.791Z",
"startDateTime": "2019-08-28T12:02:41.791Z"
}
}
Delete shopping cart
DELETE /shoppingCart/{id}
Description
This operation deletes a shopping cart entity.
Usage Samples
Here's an example of a request for deleting a shoppoing cart.
Request
DELETE /tmf-api/shoppingCart/v4/shoppingCart/1203
Response
204
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 54 of 58
API NOTIFICATIONS
For every single of operation on the entities use the following templates and provide sample REST
notification POST calls.
It is assumed that the Pub/Sub uses the Register and UnRegister mechanisms described in the REST
Guidelines reproduced below.
Register listener
POST /hub
Description
Sets the communication endpoint address the service instance must use to deliver information about its health
state, execution state, failures and metrics. Subsequent POST calls will be rejected by the service if it does not
support multiple listeners. In this case DELETE /api/hub/{id} must be called before an endpoint can be created
again.
Behavior
Returns HTTP/1.1 status code 204 if the request was successful.
Returns HTTP/1.1 status code 409 if request is not successful.
Usage Samples
Here's an example of a request for registering a listener.
Request
POST /api/hub
Accept: application/json
{"callback": "http://in.listener.com"}
Response
201
Content-Type: application/json
Location: /api/hub/42
{"id":"42","callback":"http://in.listener.com","query":null}
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 55 of 58
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 56 of 58
Unregister listener
DELETE /hub/{id}
Description
Clears the communication endpoint address that was set by creating the Hub..
Behavior
Returns HTTP/1.1 status code 204 if the request was successful.
Returns HTTP/1.1 status code 404 if the resource is not found.
Usage Samples
Here's an example of a request for un-registering a listener.
Request
DELETE /api/hub/42
Accept: application/json
Response
204
Publish Event to listener
POST /client/listener
Description
Clears the communication endpoint address that was set by creating the Hub.
Provides to a registered listener the description of the event that was raised. The /client/listener url is the
callback url passed when registering the listener.
Behavior
Returns HTTP/1.1 status code 201 if the service is able to set the configuration.
Usage Samples
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 57 of 58
Here's an example of a notification received by the listener. In this example “EVENT TYPE” should be replaced by
one of the notification types supported by this API (see Notification resources Models section) and EVENT BODY
refers to the data structure of the given notification type.
Request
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
For detailed examples on the general TM Forum notification mechanism, see the TMF REST Design
Guidelines.
Shoping Cart Management API REST Specification
© TM Forum 2019. All Rights Reserved. Page 58 of 58
Acknowledgements
Release History
Release
Number
Date Release led by: Description
Release 1.0 04/15/2017 Pierre Gauthier
TM Forum
pgauthier@tmforum.org
Mariano Belaunde
Orange Labs
First Release of the Document.
Release 2.0 11/06/2018 Mariano Belaunde
Orange Labs
Alignment with Guidelines 3.0
Release 4.0 12-Aug-2019 Jacob Avraham
Amdocs
jacoba@amdocs.com
Alginment with new schema of V4
Contributors to Document
Jacob Avraham Amdocs
Mariano Belaunde Orange
Pierre Gauthier TM Forum
