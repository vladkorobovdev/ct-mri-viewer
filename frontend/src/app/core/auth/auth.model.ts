export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  firstName: string;
  secondName: string;
  email: string;
  password: string;
  pesel: string;
  phone: string;
}

export interface UserResponse {
  email: string;
  roles: string[];
}

