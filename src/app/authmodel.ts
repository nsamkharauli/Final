export interface AuthUser{
  firstName: string;
  lastName: string;
  email: string;
}

export interface LogInRes{
  token: string;
  user: AuthUser;
}