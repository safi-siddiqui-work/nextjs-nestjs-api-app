import { ZodError } from "zod";
import { ResponseBodyType } from "./types";

export type ResponseActionReturnType = ReturnType<typeof ResponseAction>;

export const ResponseAction = async (
  callback: () => Promise<ResponseBodyType>,
): Promise<ResponseBodyType> => {
  try {
    return await callback();
  } catch (err) {
    if (err instanceof ZodError) {
      return {
        success: false,
        error: {
          // message: err?.message, // stringified issues
          message: err?.issues?.at(0)?.message ?? "Zod Failure",
          // message: err?.name,
          issues: err?.issues,
          status: 403,
        },
      };
    }

    const error = err as Error;

    return {
      success: false,
      error: {
        message:
          error?.message ?? "An error occurred while processing the request.",
        // issues: [
        //   {
        //     code: "custom",
        //     path: ['response'],
        //     message:
        //       error?.message ??
        //       "An error occurred while processing the request.",
        //   },
        // ],
        status: 403,
      },
    };
  }
};
