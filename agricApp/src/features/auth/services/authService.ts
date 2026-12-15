import {
  LoginValues,
  SignUpValues,
  ForgetPasswordValues,
  OtpValues,
} from "../types";


export const authService = {
  async signUp(_values: SignUpValues): Promise<void> {
    router.post(
      "/signup",
      signupLimiter,
      validate(signupSchema),
      authController.signup,
    );
  },

  async login(_values: LoginValues): Promise<void> {
    router.post(
      "/signin",
      signinLimiter,
      validate(signinSchema),
      authController.signin,
    );
  },

  async forgetPassword(_values: ForgetPasswordValues): Promise<void> {
    router.post(
      "/forget-password",
      forgetPasswordLimiter,
      validate(forgetPasswordSchema),
      authController.forgetPassword,
    );
  },

  async verifyOtp(_values: OtpValues): Promise<void> {
    router.post(
      "/verify-otp",
      verifyOtpLimiter,
      validate(verifyOtpSchema),
      authController.verifyOtp,
    );
  },
};
