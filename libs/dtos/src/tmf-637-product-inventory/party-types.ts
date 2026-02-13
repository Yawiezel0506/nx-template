import { ApiProperty } from '@nestjs/swagger';

import { Characteristic } from './characteristic';
import { ContactMedium637 as ContactMedium } from './contact-medium';
import { IndividualStateType } from './enums';
import { Quantity } from './quantity';
import { EntityRef } from './references';
import { RelatedPartyOrPartyRole } from './related-party-or-party-role';
import {
  AgreementRef,
  BaseEntity,
  BaseReferenceWithReferredType,
} from '../tmf-common';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Attachment
 */
export class Attachment extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'URL',
    required: false,
  })
  url?: string;

  @ApiProperty({
    description: 'Content',
    required: false,
  })
  content?: string;

  @ApiProperty({
    description: 'Size',
    type: () => Quantity,
    required: false,
  })
  size?: Quantity;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Attachment type',
    required: true,
  })
  attachmentType: string;

  @ApiProperty({
    description: 'MIME type',
    required: true,
  })
  mimeType: string;
}

/**
 * Party reference
 */
export class PartyRef extends BaseReferenceWithReferredType {}

/**
 * Party role reference
 */
export class PartyRoleRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Party ID',
    required: false,
  })
  partyId?: string;

  @ApiProperty({
    description: 'Party name',
    required: false,
  })
  partyName?: string;
}

/**
 * Other name for individual
 */
export class OtherNameIndividual {
  @ApiProperty({
    description: 'Title',
    required: false,
  })
  title?: string;

  @ApiProperty({
    description: 'Aristocratic title',
    required: false,
  })
  aristocraticTitle?: string;

  @ApiProperty({
    description: 'Generation',
    required: false,
  })
  generation?: string;

  @ApiProperty({
    description: 'Given name',
    required: false,
  })
  givenName?: string;

  @ApiProperty({
    description: 'Preferred given name',
    required: false,
  })
  preferredGivenName?: string;

  @ApiProperty({
    description: 'Family name prefix',
    required: false,
  })
  familyNamePrefix?: string;

  @ApiProperty({
    description: 'Family name',
    required: false,
  })
  familyName?: string;

  @ApiProperty({
    description: 'Legal name',
    required: false,
  })
  legalName?: string;

  @ApiProperty({
    description: 'Middle name',
    required: false,
  })
  middleName?: string;

  @ApiProperty({
    description: 'Full name',
    required: false,
  })
  fullName?: string;

  @ApiProperty({
    description: 'Formatted name',
    required: false,
  })
  formattedName?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}

/**
 * Individual identification
 */
export class IndividualIdentification extends BaseEntity {
  @ApiProperty({
    description: 'Identification ID',
    required: false,
  })
  identificationId?: string;

  @ApiProperty({
    description: 'Issuing authority',
    required: false,
  })
  issuingAuthority?: string;

  @ApiProperty({
    description: 'Issuing date',
    required: false,
  })
  issuingDate?: string;

  @ApiProperty({
    description: 'Identification type',
    required: false,
  })
  identificationType?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Attachments',
    type: () => [Attachment],
    required: false,
  })
  attachment?: Attachment[];
}

/**
 * External identifier
 */
export class ExternalIdentifier extends BaseEntity {
  @ApiProperty({
    description: 'Owner',
    required: false,
  })
  owner?: string;

  @ApiProperty({
    description: 'External identifier type',
    required: false,
  })
  externalIdentifierType?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: true,
  })
  id: string;
}

/**
 * Disability
 */
export class Disability {
  @ApiProperty({
    description: 'Disability code',
    required: false,
  })
  disabilityCode?: string;

  @ApiProperty({
    description: 'Disability name',
    required: false,
  })
  disabilityName?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}

/**
 * Language ability
 */
export class LanguageAbility {
  @ApiProperty({
    description: 'Language code',
    required: false,
  })
  languageCode?: string;

  @ApiProperty({
    description: 'Language name',
    required: false,
  })
  languageName?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Is favourite language',
    required: false,
  })
  isFavouriteLanguage?: boolean;

  @ApiProperty({
    description: 'Writing proficiency',
    required: false,
  })
  writingProficiency?: string;

  @ApiProperty({
    description: 'Reading proficiency',
    required: false,
  })
  readingProficiency?: string;

  @ApiProperty({
    description: 'Speaking proficiency',
    required: false,
  })
  speakingProficiency?: string;

  @ApiProperty({
    description: 'Listening proficiency',
    required: false,
  })
  listeningProficiency?: string;
}

/**
 * Skill
 */
export class Skill {
  @ApiProperty({
    description: 'Skill code',
    required: false,
  })
  skillCode?: string;

  @ApiProperty({
    description: 'Skill name',
    required: false,
  })
  skillName?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Evaluated level',
    required: false,
  })
  evaluatedLevel?: string;

  @ApiProperty({
    description: 'Comment',
    required: false,
  })
  comment?: string;
}

/**
 * Tax definition
 */
export class TaxDefinition extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Tax type',
    required: false,
  })
  taxType?: string;

  @ApiProperty({
    description: 'Jurisdiction name',
    required: false,
  })
  jurisdictionName?: string;

  @ApiProperty({
    description: 'Jurisdiction level',
    required: false,
  })
  jurisdictionLevel?: string;
}

/**
 * Tax exemption certificate
 */
export class TaxExemptionCertificate extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Certificate number',
    required: false,
  })
  certificateNumber?: string;

  @ApiProperty({
    description: 'Issuing jurisdiction',
    required: false,
  })
  issuingJurisdiction?: string;

  @ApiProperty({
    description: 'Reason',
    required: false,
  })
  reason?: string;

  @ApiProperty({
    description: 'Attachments',
    type: () => [Attachment],
    required: false,
  })
  attachment?: Attachment[];

  @ApiProperty({
    description: 'Tax definitions',
    type: () => [TaxDefinition],
    required: false,
  })
  taxDefinition?: TaxDefinition[];

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}

/**
 * Party credit profile
 */
export class PartyCreditProfile extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Credit agency name',
    required: false,
  })
  creditAgencyName?: string;

  @ApiProperty({
    description: 'Credit agency type',
    required: false,
  })
  creditAgencyType?: string;

  @ApiProperty({
    description: 'Rating reference',
    required: false,
  })
  ratingReference?: string;

  @ApiProperty({
    description: 'Rating score',
    required: false,
  })
  ratingScore?: number;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}

/**
 * Credit profile
 */
export class CreditProfile extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Credit profile date',
    required: false,
  })
  creditProfileDate?: string;

  @ApiProperty({
    description: 'Credit risk rating',
    required: false,
  })
  creditRiskRating?: number;

  @ApiProperty({
    description: 'Credit score',
    required: false,
  })
  creditScore?: number;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}

/**
 * Individual
 */
export class Individual extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'External references',
    type: () => [ExternalIdentifier],
    required: false,
  })
  externalReference?: ExternalIdentifier[];

  @ApiProperty({
    description: 'Party characteristics',
    type: () => [Characteristic],
    required: false,
  })
  partyCharacteristic?: Characteristic[];

  @ApiProperty({
    description: 'Tax exemption certificates',
    type: () => [TaxExemptionCertificate],
    required: false,
  })
  taxExemptionCertificate?: TaxExemptionCertificate[];

  @ApiProperty({
    description: 'Credit ratings',
    type: () => [PartyCreditProfile],
    required: false,
  })
  creditRating?: PartyCreditProfile[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedPartyOrPartyRole],
    required: false,
  })
  relatedParty?: RelatedPartyOrPartyRole[];

  @ApiProperty({
    description: 'Contact mediums',
    type: () => [ContactMedium],
    required: false,
  })
  contactMedium?: ContactMedium[];

  @ApiProperty({
    description: 'Gender',
    required: false,
  })
  gender?: string;

  @ApiProperty({
    description: 'Place of birth',
    required: false,
  })
  placeOfBirth?: string;

  @ApiProperty({
    description: 'Country of birth',
    required: false,
  })
  countryOfBirth?: string;

  @ApiProperty({
    description: 'Nationality',
    required: false,
  })
  nationality?: string;

  @ApiProperty({
    description: 'Marital status',
    required: false,
  })
  maritalStatus?: string;

  @ApiProperty({
    description: 'Birth date',
    required: false,
  })
  birthDate?: string;

  @ApiProperty({
    description: 'Death date',
    required: false,
  })
  deathDate?: string;

  @ApiProperty({
    description: 'Title',
    required: false,
  })
  title?: string;

  @ApiProperty({
    description: 'Aristocratic title',
    required: false,
  })
  aristocraticTitle?: string;

  @ApiProperty({
    description: 'Generation',
    required: false,
  })
  generation?: string;

  @ApiProperty({
    description: 'Preferred given name',
    required: false,
  })
  preferredGivenName?: string;

  @ApiProperty({
    description: 'Family name prefix',
    required: false,
  })
  familyNamePrefix?: string;

  @ApiProperty({
    description: 'Legal name',
    required: false,
  })
  legalName?: string;

  @ApiProperty({
    description: 'Middle name',
    required: false,
  })
  middleName?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Formatted name',
    required: false,
  })
  formattedName?: string;

  @ApiProperty({
    description: 'Location',
    required: false,
  })
  location?: string;

  @ApiProperty({
    description: 'Status',
    enum: IndividualStateType,
    required: false,
  })
  status?: IndividualStateType;

  @ApiProperty({
    description: 'Other name',
    type: () => OtherNameIndividual,
    required: false,
  })
  otherName?: OtherNameIndividual;

  @ApiProperty({
    description: 'Individual identification',
    type: () => IndividualIdentification,
    required: false,
  })
  individualIdentification?: IndividualIdentification;

  @ApiProperty({
    description: 'Disabilities',
    type: () => [Disability],
    required: false,
  })
  disability?: Disability[];

  @ApiProperty({
    description: 'Language abilities',
    type: () => [LanguageAbility],
    required: false,
  })
  languageAbility?: LanguageAbility[];

  @ApiProperty({
    description: 'Skills',
    type: () => [Skill],
    required: false,
  })
  skill?: Skill[];

  @ApiProperty({
    description: 'Family name',
    required: false,
  })
  familyName?: string;

  @ApiProperty({
    description: 'Given name',
    required: false,
  })
  givenName?: string;
}

/**
 * Party role
 */
export class PartyRole extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Role',
    required: false,
  })
  role?: string;

  @ApiProperty({
    description: 'Engaged party',
    type: () => PartyRef,
    required: false,
  })
  engagedParty?: PartyRef;

  @ApiProperty({
    description: 'Party role specification',
    type: () => EntityRef,
    required: false,
  })
  partyRoleSpecification?: EntityRef;

  @ApiProperty({
    description: 'Characteristics',
    type: () => [Characteristic],
    required: false,
  })
  characteristic?: Characteristic[];

  @ApiProperty({
    description: 'Accounts',
    type: () => [EntityRef],
    required: false,
  })
  account?: EntityRef[];

  @ApiProperty({
    description: 'Agreements',
    type: () => [AgreementRef],
    required: false,
  })
  agreement?: AgreementRef[];

  @ApiProperty({
    description: 'Contact mediums',
    type: () => [ContactMedium],
    required: false,
  })
  contactMedium?: ContactMedium[];

  @ApiProperty({
    description: 'Payment methods',
    type: () => [EntityRef],
    required: false,
  })
  paymentMethod?: EntityRef[];

  @ApiProperty({
    description: 'Credit profiles',
    type: () => [CreditProfile],
    required: false,
  })
  creditProfile?: CreditProfile[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedPartyOrPartyRole],
    required: false,
  })
  relatedParty?: RelatedPartyOrPartyRole[];

  @ApiProperty({
    description: 'Status',
    required: false,
  })
  status?: string;

  @ApiProperty({
    description: 'Status reason',
    required: false,
  })
  statusReason?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}
