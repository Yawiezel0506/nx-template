/**
 * Possible values for the status of the product
 */
export enum ProductStatusType {
  Created = 'created',
  PendingActive = 'pendingActive',
  Cancelled = 'cancelled',
  Active = 'active',
  PendingTerminate = 'pendingTerminate',
  Terminated = 'terminated',
  Suspended = 'suspended',
  Aborted = 'aborted',
}

/**
 * Action type for order items
 */
export enum ItemActionType {
  Add = 'add',
  Modify = 'modify',
  Delete = 'delete',
  NoChange = 'noChange',
}

/**
 * Possible values for the state of an individual
 */
export enum IndividualStateType {
  Initialized = 'initialized',
  Validated = 'validated',
  Deceased = 'deceased',
}

/**
 * Expression language types
 */
export enum ExpressionLanguageEnum {
  Turtle = 'Turtle',
  JsonLd = 'JSON-LD',
  RdfXml = 'RDF-XML',
  Other = 'Other',
}

/**
 * Geographic location types
 */
export enum GeographicLocationType {
  GeoJsonPoint = 'GeoJsonPoint',
  GeoJsonMultiPoint = 'GeoJsonMultiPoint',
  GeoJsonLineString = 'GeoJsonLineString',
  GeoJsonMultiLineString = 'GeoJsonMultiLineString',
  GeoJsonPolygon = 'GeoJsonPolygon',
}
