/**
 * Resource Status Type enumeration
 */
export enum ResourceStatusType {
  AVAILABLE = 'available',
  RESERVED = 'reserved',
  ALARM = 'alarm',
  STANDBY = 'standby',
  SUSPENDED = 'suspended',
}

/**
 * Resource Administrative State Type enumeration
 */
export enum ResourceAdministrativeStateType {
  LOCKED = 'locked',
  UNLOCKED = 'unlocked',
  SHUTDOWN = 'shutdown',
}

/**
 * Resource Operational State Type enumeration
 */
export enum ResourceOperationalStateType {
  ENABLE = 'enable',
  DISABLE = 'disable',
}

/**
 * Resource Usage State Type enumeration
 */
export enum ResourceUsageStateType {
  IDLE = 'idle',
  ACTIVE = 'active',
  BUSY = 'busy',
}
