import type { components } from "../api.js";

export type {
  UserRole,
  UserStatus,
  AdminRole,
  AuthMe,
  AuthLoginUser,
  RegisterRequest,
  LoginRequest,
  ChangePasswordRequest,
  ForgotPasswordRequest,
  PasswordResetRequest,
  VerificationCodeRequest,
  Session,
  SecuritySettings,
  TwoFactorSetup,
  RecoveryCodes,
  AuthRefreshResponse,
} from "../types.js";

export type LoginResponse = {
  user: components["schemas"]["User"];
  expiresAt?: string;
  csrfToken?: string;
};
export type RegisterResponse = components["schemas"]["User"];
