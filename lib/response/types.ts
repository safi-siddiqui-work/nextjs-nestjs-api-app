import {
  AuthenticationResponseJSON,
  PublicKeyCredentialCreationOptionsJSON,
  PublicKeyCredentialRequestOptionsJSON,
  RegistrationResponseJSON,
} from "@simplewebauthn/browser";
import { $ZodIssue } from "zod/v4/core";

export type ResponseBodyType = {
  success?: boolean;
  data?: ResponseBodyDataType;
  error?: ResponseErrorType;
};

export type ResponseErrorType = {
  message?: string;
  status?: number;
  issues?: $ZodIssue[];
};

export type ResponseBodyDataType = {
  user?: Partial<UserType>;
  session?: Partial<SessionType>;
  passkey?: Partial<PasskeyType>;
};

type UserType = {
  name?: string;
  email?: string;
  username?: string;
  picture?: string;
};

type SessionType = {
  extraAccessToken?: string;
  expiresAt?: string;
  scope?: SessionScopeType;
};

type SessionScopeType =
  | "LOGIN"
  | "SIGNUP_EMAIL_VERIFY"
  | "SIGNUP_EMAIL_CREATE"
  | "SIGNUP_EMAIL_PASSKEY_VERIFY"
  | "SIGNUP_EMAIL_PASSKEY_CREATE_USER"
  | "SIGNUP_EMAIL_PASSKEY_CREATE_PASSKEY"
  | "SIGNIN_EMAIL_PASSWORDLESS_VERIFY"
  | "FORGOT_PASSWORD_EMAIL_VERIFY"
  | "FORGOT_PASSWORD_EMAIL_UPDATE";

type PasskeyType = {
  extraUserEmail?: string;
  extraPublicKeyCredentialCreationOptions?: PublicKeyCredentialCreationOptionsJSON;
  extraRegistrationResponse?: RegistrationResponseJSON;
  extraPublicKeyCredentialRequestOptionsJSON?: PublicKeyCredentialRequestOptionsJSON;
  extraAuthenticationResponseJSON?: AuthenticationResponseJSON;
};
