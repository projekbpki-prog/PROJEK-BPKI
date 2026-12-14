export type AuthenticatedUser = {
  id: string | number;
  name: string;
  username?: string | null;
  email: string;
  roles: string[];
  permissions: string[];
};

export type LoginCredentials = {
  usernameOrEmail: string;
  password: string;
};
