import { EnvServer } from "@/lib/envs/env-server";

const baseUrl = EnvServer?.API_URL;
export const ApiRoutes = {
  home: `${baseUrl}/`,
  auth: {
    emailRegistration: {
      requestOtp: `${baseUrl}/auth/email-registration/request-otp`,
      verifyOtp: `${baseUrl}/auth/email-registration/verify-otp`,
      createUser: `${baseUrl}/auth/email-registration/create-user`,
    },
    emailPasskeyRegistration: {
      requestOtp: `${baseUrl}/auth/email-passkey-registration/request-otp`,
      verifyOtp: `${baseUrl}/auth/email-passkey-registration/verify-otp`,
      createUser: `${baseUrl}/auth/email-passkey-registration/create-user`,
      createPasskey: {
        generateRegisterOptions: `${baseUrl}/auth/email-passkey-registration/create-passkey/generate-register-options`,
        verifyRegisterOptions: `${baseUrl}/auth/email-passkey-registration/create-passkey/verify-register-options`,
      },
    },
    emailPasswordlessLogin: {
      requestOtp: `${baseUrl}/auth/email-passwordless-login/request-otp`,
      verifyOtp: `${baseUrl}/auth/email-passwordless-login/verify-otp`,
    },
    emailPasskeyLogin: {
      generateAuthenticateOptions: `${baseUrl}/auth/email-passkey-login/generate-authenticate-options`,
      verifyAuthenticateOptions: `${baseUrl}/auth/email-passkey-login/verify-authenticate-options`,
    },
    socialOauth: {
      googleLogin: `${baseUrl}/auth/social-oauth/google-login`,
      microsoftLogin: `${baseUrl}/auth/social-oauth/microsoft-login`,
    },
    forgotPassword: {
      requestOtp: `${baseUrl}/auth/forgot-password/request-otp`,
      verifyOtp: `${baseUrl}/auth/forgot-password/verify-otp`,
      updatePassword: `${baseUrl}/auth/forgot-password/update-password`,
    },
    currentUser: {
      userDetatils: `${baseUrl}/auth/current-user/details`,
    },
    // emailPasskey: {
    //   registerOptions: `${baseUrl}/auth/email-passkey/register-options`,
    //   registerVerify: `${baseUrl}/auth/email-passkey/register-verify`,
    // },
    emailPasswordLogin: `${baseUrl}/auth/email-password-login`,
    logout: `${baseUrl}/auth/logout`,
  },
};
