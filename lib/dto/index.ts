import { ResponseBodyDataType, ResponseBodyType } from "../response/types";

export const ResponseDto = (body?: ResponseBodyType): ResponseBodyType => {
  const { success, error, data } = body ?? {};
  // const { user } = data ?? {};

  return {
    success,
    error,
    data: data && {
      ...(data?.user && { user: UserDto(data?.user) }),
      // ...(data?.session && { session: SessionDto(data?.session) }),
      ...(data?.passkey && { passkey: PasskeyDto(data?.passkey) }),
    },
  };
};

export const UserDto = (
  body?: ResponseBodyDataType["user"],
): ResponseBodyDataType["user"] => {
  const { name, email, username, picture } = body ?? {};

  return {
    name,
    email,
    username,
    picture
  };
};

export const SessionDto = (
  body?: ResponseBodyDataType["session"],
): ResponseBodyDataType["session"] => {
  const {} = body ?? {};

  return {};
};

export const PasskeyDto = (
  body?: ResponseBodyDataType["passkey"],
): ResponseBodyDataType["passkey"] => {
  const {
    extraPublicKeyCredentialCreationOptions,
    extraPublicKeyCredentialRequestOptionsJSON,
  } = body ?? {};

  return {
    extraPublicKeyCredentialCreationOptions,
    extraPublicKeyCredentialRequestOptionsJSON,
  };
};
