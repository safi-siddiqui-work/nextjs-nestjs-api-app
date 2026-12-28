import { ZodError } from "zod";
import { ResponseBodyType } from "../response/types";

export const ThrowError = (body?: ResponseBodyType): void => {
  if (body?.error) {
    if (body?.error?.issues) {
      throw new ZodError(body?.error?.issues);
    } else {
      throw new Error(body?.error?.message, {
        cause: body?.error,
      });
    }
  }
};

// export const ThrowZodError = (body?: ResponseBodyType): void => {
//   throw new ZodError(
//     body?.error?.issues ?? [
//       {
//         code: "custom",
//         message: "No issues detected",
//         path: [],
//       },
//     ],
//   );
// };
