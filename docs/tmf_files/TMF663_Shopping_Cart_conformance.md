Mandatory attribute when parent is present Rule
cartItem.productOffering (if present) See conditions for ProductOfferingRef
at cartItem.product.productOffering.
cartTotalPrice (if present) See conditions for CartPrice at
cartItem.itemPrice.
cartTotalPrice.price M
See conditions for Price at
cartItem.itemPrice.price.
cartTotalPrice.priceAlteration (if present) See conditions for PriceAlteration at
cartItem.itemPrice.priceAlteration.
cartTotalPrice.priceAlteration.price M
See conditions for Price at
cartItem.itemPrice.price.
cartTotalPrice.priceAlteration.productOfferingPrice (if
present)
See conditions for
ProductOfferingPriceRef at
cartItem.itemPrice.priceAlteration.produ
ctOfferingPrice.
cartTotalPrice.productOfferingPrice (if present) See conditions for
ProductOfferingPriceRef at
cartItem.itemPrice.priceAlteration.produ
ctOfferingPrice.
contactMedium (if present) See conditions for ContactMedium at
cartItem.product.relatedParty.partyOrP
artyRole.contactMedium.
relatedParty (if present) See conditions for
RelatedPartyOrPartyRole at
cartItem.product.relatedParty.
relatedParty.partyOrPartyRole (if present) See conditions for PartyOrPartyRole at
cartItem.product.relatedParty.partyOrP
artyRole.
relatedParty.partyOrPartyRole.engagedParty M
See conditions for PartyRef at
cartItem.product.relatedParty.partyOrP
artyRole.engagedParty.
relatedParty.partyOrPartyRole.account (if present) See conditions for AccountRef at
cartItem.product.relatedParty.partyOrP
artyRole.account.
relatedParty.partyOrPartyRole.agreement (if present) See conditions for AgreementRef at
cartItem.product.relatedParty.partyOrP
artyRole.agreement.
relatedParty.partyOrPartyRole.characteristic (if present) See conditions for Characteristic at
cartItem.product.intent.characteristic.
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 11
Mandatory attribute when parent is present Rule
relatedParty.partyOrPartyRole.characteristic.characteristicR
elationship (if present)
See conditions for
CharacteristicRelationship at
cartItem.product.intent.characteristic.ch
aracteristicRelationship.
relatedParty.partyOrPartyRole.contactMedium (if present) See conditions for ContactMedium at
cartItem.product.relatedParty.partyOrP
artyRole.contactMedium.
relatedParty.partyOrPartyRole.creditProfile (if present) See conditions for CreditProfile at
cartItem.product.relatedParty.partyOrP
artyRole.creditProfile.
relatedParty.partyOrPartyRole.creditRating (if present) See conditions for PartyCreditProfile at
cartItem.product.relatedParty.partyOrP
artyRole.creditRating.
relatedParty.partyOrPartyRole.externalReference (if
present)
See conditions for ExternalIdentifier at
cartItem.product.place.place.externalId
entifier.
relatedParty.partyOrPartyRole.individualIdentification (if
present)
See conditions for
IndividualIdentification at
cartItem.product.relatedParty.partyOrP
artyRole.individualIdentification.
relatedParty.partyOrPartyRole.individualIdentification.attach
ment (if present)
See conditions for
AttachmentRefOrValue at
cartItem.product.intent.attachment.
relatedParty.partyOrPartyRole.organizationChildRelationshi
p (if present)
See conditions for
OrganizationChildRelationship at
cartItem.product.relatedParty.partyOrP
artyRole.organizationChildRelationship.
relatedParty.partyOrPartyRole.organizationChildRelationshi
p.organization (if present)
See conditions for OrganizationRef at
cartItem.product.relatedParty.partyOrP
artyRole.organizationChildRelationship.
organization.
relatedParty.partyOrPartyRole.organizationIdentification (if
present)
See conditions for
OrganizationIdentification at
cartItem.product.relatedParty.partyOrP
artyRole.organizationIdentification.
relatedParty.partyOrPartyRole.organizationIdentification.att
achment (if present)
See conditions for
AttachmentRefOrValue at
cartItem.product.intent.attachment.
relatedParty.partyOrPartyRole.organizationParentRelations
hip (if present)
See conditions for
OrganizationParentRelationship at
cartItem.product.relatedParty.partyOrP
artyRole.organizationParentRelationshi
p.
relatedParty.partyOrPartyRole.organizationParentRelations
hip.organization (if present)
See conditions for OrganizationRef at
cartItem.product.relatedParty.partyOrP
artyRole.organizationChildRelationship.
organization.
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 12
Mandatory attribute when parent is present Rule
relatedParty.partyOrPartyRole.otherName (if present) See conditions for
OtherNameOrganization at
cartItem.product.relatedParty.partyOrP
artyRole.otherName.
relatedParty.partyOrPartyRole.partyCharacteristic (if
present)
See conditions for Characteristic at
cartItem.product.intent.characteristic.
relatedParty.partyOrPartyRole.partyCharacteristic.character
isticRelationship (if present)
See conditions for
CharacteristicRelationship at
cartItem.product.intent.characteristic.ch
aracteristicRelationship.
relatedParty.partyOrPartyRole.partyRoleSpecification (if
present)
See conditions for
PartyRoleSpecificationRef at
cartItem.product.relatedParty.partyOrP
artyRole.partyRoleSpecification.
relatedParty.partyOrPartyRole.paymentMethod (if present) See conditions for PaymentMethodRef
at
cartItem.product.relatedParty.partyOrP
artyRole.paymentMethod.
relatedParty.partyOrPartyRole.taxExemptionCertificate (if
present)
See conditions for
TaxExemptionCertificate at
cartItem.product.relatedParty.partyOrP
artyRole.taxExemptionCertificate.
relatedParty.partyOrPartyRole.taxExemptionCertificate.atta
chment (if present)
See conditions for
AttachmentRefOrValue at
cartItem.product.intent.attachment.
relatedParty.partyOrPartyRole.taxExemptionCertificate.taxD
efinition (if present)
See conditions for TaxDefinition at
cartItem.product.relatedParty.partyOrP
artyRole.taxExemptionCertificate.taxDe
finition.
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 13
Notification Model Conformance
There are no mandatory notifications for this API.
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 14
API Operations Conformance
For every single resource the following tables includes mandatory operations.
ShoppingCart Mandatory Operations
The following table indicates which ones are mandatory for the ShoppingCart resource:
Uniform API Operation Comment
GET
POST
DELETE
Shopping Cart Conformance Profile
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
GET /shoppingCart?fields=...&{filtering}
List or find ShoppingCart objects.
Attribute selection is mandatory for all first level attributes except for the href attribute.
Filtering on sub-resources is optional for all compliance levels
GET /shoppingCart/{id}?fields=...&{filtering}
This operation retrieves a ShoppingCart entity. Attribute selection enabled for all first level
attributes.
Attribute selection is mandatory for all first level attributes except for the href attribute.
Filtering on sub-resources is optional for all compliance levels
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 16
API POST Operation Conformance
All the POST operations in this API share the same status code pattern.
POST Mandatory/Optional
Status Code 201 if resource created M
POST /shoppingCart?fields=...&{filtering}
This operation creates a ShoppingCart entity.
The following table provides the list of mandatory attributes when creating an instance of the
ShoppingCart resource, including any possible rule, conditions and applicable default
values.
Mandatory Attribute Rule
@type
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 17
API PATCH Operation Conformance
All the PATCH operations in this API share the same status code pattern.
The mandatory application context is JSON Merge.
PATCH Mandatory/Optional
Status Code 200 if resource modified M
PATCH /shoppingCart/{id}?fields=...&{filtering}
This operation updates partially a ShoppingCart entity.
Non Patchable Attribute Rule
cartTotalPrice
creationDate
href
id
lastUpdate
@baseType @baseType is immutable
@schemaLocation @schemaLocation is immutable
@type @type is immutable
Patchable Attribute Rule
cartItem
contactMedium
relatedParty
validFor
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 18
API DELETE Operation Conformance
All the DELETE operations in this API share the same status code pattern.
DELETE Mandatory/Optional
Status Code 204 if resource deleted M
DELETE /shoppingCart/{id}
This operation deletes a ShoppingCart entity.
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 19
Acknowledgements
Release History
Release Number Date Release led by: Description
Version History
Version Number Date Modified by Description
Shopping Cart Conformance Profile
© TM Forum 2023. All Rights Reserved. Page 20
