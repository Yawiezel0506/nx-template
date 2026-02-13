Automatic Zoom
Mandatory attribute when parent is present Rule
productOrderItem.product.relatedParty.partyOrPartyRole.or
ganizationParentRelationship (if present)
@type M
productOrderItem.product.relatedParty.partyOrPartyRole.or
ganizationParentRelationship.organization (if present)
See conditions for OrganizationRef at
productOrderItem.product.relatedParty.
partyOrPartyRole.organizationChildRel
ationship.organization.
productOrderItem.product.relatedParty.partyOrPartyRole.ot
herName (if present)
@type M
productOrderItem.product.relatedParty.partyOrPartyRole.pa
rtyCharacteristic (if present)
See conditions for Characteristic at
productOrderItem.product.intent.charac
teristic.
productOrderItem.product.relatedParty.partyOrPartyRole.pa
rtyCharacteristic.characteristicRelationship (if present)
See conditions for
CharacteristicRelationship at
productOrderItem.product.intent.charac
teristic.characteristicRelationship.
productOrderItem.product.relatedParty.partyOrPartyRole.pa
rtyRoleSpecification (if present)
@type M
id M
productOrderItem.product.relatedParty.partyOrPartyRole.pa
ymentMethod (if present)
@type M
id M
productOrderItem.product.relatedParty.partyOrPartyRole.ta
xExemptionCertificate (if present)
@type M
productOrderItem.product.relatedParty.partyOrPartyRole.ta
xExemptionCertificate.attachment (if present)
See conditions for
AttachmentRefOrValue at
productOrderItem.product.intent.attach
ment.
productOrderItem.product.relatedParty.partyOrPartyRole.ta
xExemptionCertificate.taxDefinition (if present)
@type M
productOrderItem.qualification (if present)
@type M
id M
productOrderItem.quoteItem (if present)
@type M
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 11
Mandatory attribute when parent is present Rule
quoteId M
quoteItemId M
agreement (if present) See conditions for AgreementRef at
productOrderItem.product.relatedParty.
partyOrPartyRole.agreement.
billingAccount (if present) See conditions for BillingAccountRef at
productOrderItem.billingAccount.
channel (if present)
@type M
role M
channel M
channel.channel
@type M
id M
externalId (if present) See conditions for ExternalIdentifier at
productOrderItem.product.place.place.
externalIdentifier.
note (if present) See conditions for Note at
productOrderItem.note.
orderRelationship (if present)
@type M
id M
relationshipType M
orderTotalPrice (if present) See conditions for OrderPrice at
productOrderItem.itemPrice.
orderTotalPrice.billingAccount (if present) See conditions for BillingAccountRef at
productOrderItem.billingAccount.
orderTotalPrice.price M
See conditions for Price at
productOrderItem.itemPrice.price.
orderTotalPrice.priceAlteration (if present) See conditions for PriceAlteration at
productOrderItem.itemPrice.priceAltera
tion.
orderTotalPrice.priceAlteration.price M
See conditions for Price at
productOrderItem.itemPrice.price.
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 12
Mandatory attribute when parent is present Rule
orderTotalPrice.priceAlteration.productOfferingPrice (if
present)
See conditions for
ProductOfferingPriceRef at
productOrderItem.itemPrice.priceAltera
tion.productOfferingPrice.
orderTotalPrice.productOfferingPrice (if present) See conditions for
ProductOfferingPriceRef at
productOrderItem.itemPrice.priceAltera
tion.productOfferingPrice.
payment (if present) See conditions for PaymentRef at
productOrderItem.payment.
productOfferingQualification (if present) See conditions for
ProductOfferingQualificationRef at
productOrderItem.qualification.
productOrderErrorMessage (if present)
@type M
productOrderErrorMessage.productOrderItem (if present)
@type M
productOrderId M
productOrderItemId M
productOrderJeopardyAlert (if present)
@type M
productOrderJeopardyAlert.productOrderItem (if present) See conditions for
ProductOrderItemRef at
productOrderErrorMessage.productOrd
erItem.
productOrderMilestone (if present)
@type M
productOrderMilestone.productOrderItem (if present) See conditions for
ProductOrderItemRef at
productOrderErrorMessage.productOrd
erItem.
quote (if present)
@type M
id M
relatedParty (if present) See conditions for
RelatedPartyRefOrPartyRoleRef at
productOrderItem.product.intent.related
Party.
relatedParty.partyOrPartyRole (if present) See conditions for
PartyRefOrPartyRoleRef at
productOrderItem.product.intent.related
Party.partyOrPartyRole.
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 13
Notification Model Conformance
There are no mandatory notifications for this API.
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 14
API Operations Conformance
For every single resource the following tables includes mandatory operations.
CancelProductOrder Mandatory Operations
The following table indicates which ones are mandatory for the CancelProductOrder
resource:
Uniform API Operation Comment
GET
POST
ProductOrder Mandatory Operations
The following table indicates which ones are mandatory for the ProductOrder resource:
Uniform API Operation Comment
GET
POST
DELETE
PATCH
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 15
API GET Operation Conformance
All the GET operations in this API share the same status code pattern.
GET Mandatory/Optional
Response Status Code 200 if successful M
Response Status Code 404 if not found M
Definitions for Filter
The following definitions apply to all the GET operations:
• Filtered Search: A filtered search can be applied using query parameters to obtain only
the resources that meet the criteria defined by the filtering parameters included in the
query request. Several elements can be applied to the filtered search. In that case logic,
a logical AND is applied to combine the criteria
(e.g.:?severity=<value>&status=<value>).
• Attribute selection (Limiting Response Data): In order to limit which attributes are
included in the response, the GET request can include the ?fields= query parameter.
Only those attributes whose names are supplied in this parameter will be returned.
Attribute selection capabilities are the same for collections retrieval and individual
resource queries.
• Level: The filtering and attribute selection can apply to the top level properties (attributes)
and subproperties. The tables below show which attributes need to be supported in top-
level or contained resources.
There are no mandatory GET operations for CancelProductOrder.
There are no mandatory GET operations for ProductOrder.
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 16
API POST Operation Conformance
All the POST operations in this API share the same status code pattern.
POST Mandatory/Optional
Status Code 201 if resource created M
There are no mandatory POST operations for CancelProductOrder.
There are no mandatory POST operations for ProductOrder.
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 17
API PATCH Operation Conformance
All the PATCH operations in this API share the same status code pattern.
The mandatory application context is JSON Merge.
PATCH Mandatory/Optional
Status Code 200 if resource modified M
There are no mandatory PATCH operations for CancelProductOrder.
There are no mandatory PATCH operations for ProductOrder.
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 18
API DELETE Operation Conformance
All the DELETE operations in this API share the same status code pattern.
DELETE Mandatory/Optional
Status Code 204 if resource deleted M
There is no mandatory DELETE operation for CancelProductOrder.
There is no mandatory DELETE operation for ProductOrder.
ProductOrdering Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 19
Acknowledgements
Release History
Release Number Date Release led by: Description
Version History
Version Number Date Modified by Description
ProductOrdering Conformance Profile
