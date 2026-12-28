export const WebRoutes = {
  home: "/",
  auth: {
    signup: {
      home: "/signup",

      email: {
        home: "/signup/email",
        verify: "/signup/email/verify",
        create: "/signup/email/create",
      },

      passkey: {
        home: "/signup/passkey",
        verify: "/signup/passkey/verify",
        createUser: "/signup/passkey/create-user",
        createPasskey: "/signup/passkey/create-passkey",
      },
    },
    signin: {
      home: "/signin",
      email: "/signin/email",
      passwordless: {
        home: "/signin/passwordless",
        verify: "/signin/passwordless/verify",
      },
      passkey: "/signin/passkey",
    },
    socialOauth: `/social-oauth`,
    forgotPassword: {
      home: "/forgot-password",
      verify: "/forgot-password/verify",
      update: "/forgot-password/update",
    },
  },
  account: {
    home: "/account",
  },
};
