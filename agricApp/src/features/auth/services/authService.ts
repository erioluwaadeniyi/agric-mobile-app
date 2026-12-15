import {
  LoginValues,
  SignUpValues,
  ForgetPasswordValues,
  OtpValues,
} from "../types";

const API_BASE_URL = "http://192.168.1.106:5000/api/v1";

let accessToken: string | null = null;

export type AuthUser = {
  id: string;
  username: string;
  email: string;
  role: "user" | "admin";
  isEmailVerified: boolean;
};

let currentUser: AuthUser | null = null;

export function getAccessToken(): string | null {
  return accessToken;
}

export function getCurrentUser(): AuthUser | null {
  return currentUser;
}

export function clearAccessToken(): void {
  accessToken = null;
  currentUser = null;
}

type AuthResponse = {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
};

async function postRequest<T>(endpoint: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Request failed");
  return result as T;
}

export async function authenticatedRequest<T>(
  endpoint: string,
  method: "GET" | "POST" = "GET",
  body?: unknown,
): Promise<T> {
  if (!accessToken) throw new Error("Please log in first.");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Request failed");
  return result as T;
}

export const authService = {
  async signUp(values: SignUpValues): Promise<AuthResponse> {
    const { username, email, password } = values;
    const response = await postRequest<AuthResponse>("/auth/signup", {
      username,
      email,
      password,
    });
    accessToken = response.data.accessToken;
    currentUser = response.data.user;
    return response;
  },

  async login(values: LoginValues): Promise<AuthResponse> {
    const response = await postRequest<AuthResponse>("/auth/signin", values);
    accessToken = response.data.accessToken;
    currentUser = response.data.user;
    return response;
  },

  async forgetPassword(_values: ForgetPasswordValues): Promise<void> {
    throw new Error("Password recovery is not available yet.");
  },

  async verifyOtp(_values: OtpValues): Promise<void> {
    throw new Error("OTP verification is not available yet.");
  },
};
