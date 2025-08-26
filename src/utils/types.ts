export interface User {
  id: number;
  username: string;
  email: string;
  roleId: number;
}

export interface Role {
  id: number;
  name: string;
}

export interface Application {
  id: number;
  name: string;
}

// Additional types for other entities
