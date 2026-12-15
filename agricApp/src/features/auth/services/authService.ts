import {
  LoginValues,
  SignUpValues,
  ForgetPasswordValues,
  OtpValues,
} from "../types";

const API_BASE_URL = "http://192.168.1.106:5000/api/v1";

type AuthResponse = {
  success: boolean;
  message: string;
  data: {
    user: {
      id: string;
      username: string;
      email: string;
      role: "user" | "admin";
      isEmailVerified: boolean;
    };
    accessToken: string;
  };
};

async function postRequest<T>(
  endpoint: string,
  body: unknown,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Request failed");
  }

  return result as T;
}

export const authService = {
  async signUp(values: SignUpValues): Promise<AuthResponse> {
    const { username, email, password } = values;

    return postRequest<AuthResponse>("/auth/signup", {
      username,
      email,
      password,
    });
  },

  async login(values: LoginValues): Promise<AuthResponse> {
    return postRequest<AuthResponse>("/auth/signin", values);
  },

  async forgetPassword(
    _values: ForgetPasswordValues,
  ): Promise<void> {
    throw new Error("Password recovery is not available yet.");
  },

  async verifyOtp(_values: OtpValues): Promise<void> {
    throw new Error("OTP verification is not available yet.");
  },
};