/* Common types */

/**
 * Represents a key-value pair object.
 */
export type KeyValue<K extends string, V> = {
  [key in K]: V;
};

/**
 * Represents a timestamp in the system.
 */
export type Timestamp = string; // ISO 8601 format

/**
 * Represents a unique identifier.
 */
export type UUID = string; // UUID format