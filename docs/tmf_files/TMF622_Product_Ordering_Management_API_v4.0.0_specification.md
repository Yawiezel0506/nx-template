Product Ordering API REST Specification
© TM Forum 2019. All Rights Reserved Page 76 sur 87
],
"state": "acknowledged",
"@type": "ProductOrder"
}
Delete product order
DELETE /productOrder/{id}
Description
This operation deletes a product order entity.
Usage Samples
Here's an example of a request for deleting a product order.
Request
DELETE serverRoot/tmf-api/productOrderingManagement/v4/productOrder/3774
Response
204
Operations on Cancel Product Order
List cancel product orders
GET /cancelProductOrder?fields=...&{filtering}
Description
This operation list cancel product order entities.
Attribute selection is enabled for all first level attributes.
Filtering may be available depending on the compliance level supported by an implementation.
Usage Samples
Product Ordering API REST Specification
© TM Forum 2019. All Rights Reserved Page 78 sur 87
Usage Samples
Here's an example of a cancel product order request retrieval. The given criteria is the product order request cancel
id 789-fsds5-kjp.
Request
GET serverRoot/tmf-api/productOrderingManagement/v4/cancelProductOrder/789-fsds5-kjp
Accept: application/json
Response
200
{
"id": "789-fsds5-kjp",
"href": "https://host:port/productOrderingManagement/v4/cancelProductOrder/789-fsds5-kjp",
"cancellationReason": "Duplicate order",
"effectiveCancellationDate": "2019-04-30T12:58:35.489Z",
"requestedCancellationDate": "2019-04-30T12:56:21.931Z",
"productOrder": {
"id": "45f-98f-ss45",
"href": "https://host:port/productOrderingManagement/v4/productOrder/45f-98f-ss45",
"@referredType": "ProductOrder"
},
"state": "done",
"@type": "CancelProductorder"
}
Create cancel product order
POST /cancelProductOrder
Description
This operation creates a cancel product order entity.
Mandatory and Non Mandatory Attributes
The following tables provide the list of mandatory and non mandatory attributes when creating a
CancelProductOrder, including any possible rule conditions and applicable default values. Notice that it is up to an
implementer to add additional mandatory attributes.
Mandatory Attributes Rule
productOrder
Product Ordering API REST Specification
© TM Forum 2019. All Rights Reserved Page 79 sur 87
Non Mandatory Attributes Rule
cancellationReason
effectiveCancellationDate
requestedCancellationDate
state
Additional Rules
The following table provides additional rules indicating mandatory fields in sub-resources or relationships when
creating a CancelProductOrder resource.
Context Mandatory Sub-Attributes
productOrder id
The following pre-conditions apply for this operation.
Pre-conditions
product order id must exist
Usage Samples
Here's an example of a request for cancel a product order - the resulting product order cancellation request is 789-
fsds5-kjp.
Request
POST serverRoot/tmf-api/productOrderingManagement/v4/cancelProductOrder
Content-Type: application/json
{
"cancellationReason": "Duplicate order",
"requestedCancellationDate": "2019-04-30T12:56:21.931Z",
"productOrder": {
"id": "45f-98f-ss45",
"href": "https://host:port/productOrderingManagement/v4/productOrder/45f-98f-ss45",
"@referredType": "ProductOrder"
},
"@type": "CancelProductorder"
}
Response
201
{
Product Ordering API REST Specification
© TM Forum 2019. All Rights Reserved Page 80 sur 87
"id": "789-fsds5-kjp",
"href": "https://host:port/productOrderingManagement/v4/cancelProductOrder/789-fsds5-kjp",
"cancellationReason": "Duplicate order",
"requestedCancellationDate": "2019-04-30T12:56:21.931Z",
"productOrder": {
"id": "45f-98f-ss45",
"href": "https://host:port/productOrderingManagement/v4/productOrder/45f-98f-ss45",
"@referredType": "ProductOrder"
},
"state": "done",
"@type": "CancelProductorder"
}
Product Ordering API REST Specification
© TM Forum 2019. All Rights Reserved Page 81 sur 87
API NOTIFICATIONS
For every single of operation on the entities use the following templates and provide sample REST notification POST
calls.
It is assumed that the Pub/Sub uses the Register and UnRegister mechanisms described in the REST Guidelines
reproduced below.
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
Product Ordering API REST Specification
© TM Forum 2019. All Rights Reserved Page 83 sur 87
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
For detailed examples on the general TM Forum notification mechanism, see the TMF REST Design Guidelines.
POST
Mandatory and Non Mandatory Attributes
The following tables provide the list of mandatory and non-mandatory attributes when creating a ProductOrder,
including any possible rule conditions and applicable default values. Notice that it is up to an implementer to add
additional mandatory attributes.
Mandatory Attributes Rule
productOrderItem At least one productOrderItem must be present.
Non Mandatory Attributes Rule
ProductOfferingQualification
billingAccount
cancellationDate Must be not provided in the POST request
cancellationReason Must be not provided in the POST request
category
Product Ordering API REST Specification
© TM Forum 2019. All Rights Reserved Page 84 sur 87
relatedChannel If channel provided, an id must be filled. Channel role by default is
‘submitChannel’
completionDate Must be not provided in the POST request
description
expectedCompletionDate Must be not provided in the POST request
externalId
note
notificationContact
orderDate Must be not provided in the POST request
orderTotalPrice Must be not provided in the POST request
payment
priority
quote
relatedParty Except specific change UC at least one related party must be provided
requestedCompletionDate
requestedStartDate
state Must be not provided in the POST request
Additional Rules
Additional rules for all related classes to productOrder are described in Conformance profile (in particular for
attribute cardinality).
Product Ordering Management API REST Specification
© TM Forum 2019. All Rights Reserved Page 85 sur 87
Acknowledgements
VERSION History
Release
Number
Date Release led by: Description
Release 1.0 04/15/2013 Pierre Gauthier
TM Forum
pgauthier@tmforum.org
First Release of Draft Version of the
Document.
Release 1.1 Updated for use in the Paris Spec
Jam – and rebranded.
Release 2.0 04/15/2016 Pierre Gauthier
TM Forum
pgauthier@tmforum.org
Mariano Belaunde
Orange
mariano.belaunde@oran
ge.com
Regenerated from the API Data
Model – and rebranded.
Release 3.0 11/8/2017 Pierre Gauthier
TM Forum
pgauthier@tmforum.org
Mariano Belaunde
Orange
mariano.belaunde@oran
ge.com
Ludovic Robert
Orange
ludovic.robert@orange.c
om
AP-974
The productOrder API have been
updated:
• with the guideline 3.0
• with request coming from the
community (AP954 & AP 432 for
example)
• with change requests coming
from the MEF
To list modifications taken into
account:
• Change OrderItemPrice class
name to OrderPrice name
• Add BA-ProductOrder
relationship
• Modify BA-OrderItem cardinality
Product Ordering Management API REST Specification
© TM Forum 2019. All Rights Reserved Page 86 sur 87
(0..\* --> 0..1)
• Add BA-OrderPrice relationship
• Change PlaceRef with Place
• Change relationship name
between Product-Place to
placeReforValue name
• Add geographicalAddress,
geographicalsubAddress,
geoLocation, GeoPoint
• Add @baseType,@type and
@schemaLocation attributes on
all concerned classes (Aligned
with guideline)
• Add QualificationRef class and
link from productOrderItem
• Add OrderTerm and link from
productOrderItem
• Add PaymentRef and link from
productOrderItem &
productOrder
• Add 'describing' pattern to allow
schema extension usage to
describe product spec
characteristic (same as in API
entity Catalog)
Adopt reforValue patern (based on
annotation)
3.0.1 06/12/2017 P. Gauthier / L.Robert Added attributes @type and
@schemaLocation in Product class.
Add a ‘targetResourceSchema’
attribute featuring @type and
@schemaLocation attributes to
TargetResourceSchema
4.0.0 P. Gauthier / L.Robert Schema-driven API with
polymorphism pattern
add productOfferingPrice.id
add recursive OrderItem
Product Ordering Management API REST Specification
© TM Forum 2019. All Rights Reserved Page 87 sur 87
Release History
Release
Number
Date Release led by: Description
Release 17.5 06/12/2017 Ludovic Robert
Orange
ludovic.robert@orange.com
Release 19.0 Ludovic Robert
Orange
ludovic.robert@orange.com
Version 4.0 of the API REST
Nota: the version 4.0 is assigned to all
the APIs delivered in the release 19.0
