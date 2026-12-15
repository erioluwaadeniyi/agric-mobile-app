import { LoginValues, SignUpValues, ForgetPasswordValues, OtpValues} from '../types';

const MIN_PASSWORD_LENGTH = 8;

/** Each function returns the first error message, or null when the form is valid. */

export function getSignUpError(values: SignUpValues): string | null {
  const { username, email, password, confirmPassword } = values;

  if (!username || !email || !password || !confirmPassword) {
    return 'Please fill in all fields.';
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.';
  }
  return null;
}

export function getLoginError(values: LoginValues): string | null {
  if (!values.email || !values.password) {
    return 'Please enter your email and password.';
  }
  return null;
}


export function getForgetPasswordError(values:ForgetPasswordValues): string | null {
  if(!values.email){
    return 'Please enter your email.';
  }
  return null;
}

export function getOtpError(values:OtpValues): string | null {
  if(!values.otp){
    return 'Please enter the OTP.';
  }
  return null;
}