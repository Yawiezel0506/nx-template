import { Db } from 'mongodb';
import { Connection } from 'mongoose';

/**
 * TenantConnection extends mongoose's Connection class
 * and makes the 'db' attribute mandatory (non-nullable).
 *
 * This ensures that all tenant connections have a valid database instance.
 */
export class TenantConnection extends Connection {
  /**
   * Override the db property to be mandatory (non-nullable).
   * In mongoose's Connection, db can be undefined, but for tenant connections
   * we always require it to be set.
   */
  declare db: Db;
}
