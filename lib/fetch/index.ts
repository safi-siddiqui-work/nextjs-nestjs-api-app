"use server";

import { getSessionCookie } from "../cookies/session";
import { ResponseAction } from "../response";
import { ResponseBodyType } from "../response/types";

// type RDDType = {
//   type: string;
//   loc: string[];
//   msg: string;
// };

// type RDType = {
//   detail?: RDDType[];
// };

export const fetchAction = async ({
  url,
  method = "GET",
  jsonBody,
  formData,
}: {
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  jsonBody?: object;
  formData?: FormData;
}): Promise<ResponseBodyType> =>
  ResponseAction(async () => {
    const session = await getSessionCookie();
    const bearer = `Bearer ${session?.data?.session?.extraAccessToken}`;

    const response = await fetch(url, {
      method: method,
      headers: {
        // type == "json"
        "Content-Type": jsonBody
          ? "application/json"
          : "application/x-www-form-urlencoded",

        Authorization: bearer,
      },
      body: jsonBody ? JSON.stringify(jsonBody) : formData,
    });
    const jsonData = (await response.json()) as ResponseBodyType;
    // const res = ModifyResponse(data) as ResponseBodyDataType;

    return jsonData;

    return {
      // success: true,
      // data: res,
    };
  });

// const ModifyResponse = (body: RDType): RDType => {
//   // neglect body path to get field paths
//   if (body?.detail) {
//     const errors: $ZodIssue[] = body?.detail?.map(
//       (item) =>
//         ({
//           code: "custom",
//           path: [...item?.loc?.slice(1)],
//           message: item?.msg,
//         }) satisfies $ZodIssue,
//     );

//     throw new ZodError(errors);
//   }
//   return body;
// };
