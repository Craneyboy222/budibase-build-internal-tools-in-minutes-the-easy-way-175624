/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: string;
  username: string;
  email: string;
  roles: Role[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Defines the role of a user.
 */
export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

/**
 * Defines a permission granted to a role.
 */
export interface Permission {
  id: string;
  name: string;
  description: string;
}