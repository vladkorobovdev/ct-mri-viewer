export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  pesel: string;
  phone: string;
}

export interface UserResponse {
  email: string;
  roles: string[];
}

