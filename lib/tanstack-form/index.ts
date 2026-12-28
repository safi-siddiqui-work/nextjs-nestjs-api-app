import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { AnyFormApi, DeepKeys } from "@tanstack/react-form";

type PathType = readonly (string | number)[];

export const formAction = async <TFormData>(
  form: AnyFormApi,
  obj: ResponseActionReturnType,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const res = await obj;

    if (!res?.success) {
      // Convert server Zod issues into TanStack field errors
      for (const issue of res?.error?.issues ?? []) {
        const fieldName = zodPathToFieldName<TFormData>(
          issue?.path as PathType,
        );

        if (fieldName) {
          // undefined errorMap error
          try {
            form?.setFieldMeta(fieldName as string, (meta) => ({
              ...meta,
              errorMap: {
                ...meta.errorMap,
                onSubmit: issue,
              },
            }));
          } catch (_) {}
        }
      }
    }

    return res;
  });

// export const FormAction = async <T extends FieldValues>(
//   form: UseFormReturn<T>,
//   obj: ResponseActionReturnType,
// ): ResponseActionReturnType =>
//   ResponseAction(async () => {
//     const res = await obj;
//     if (!res?.success) {
//       res?.errors?.forEach((error) => {
//         form?.setError(error?.path?.at(0) as Path<T>, {
//           message: error?.message,
//         });
//       });
//     }
//     return res;
//   });

// This produces valid TanStack-style names:
// ['email']                 // email
// ['profile', 'email']      // profile.email
// ['users', 0, 'email']     // users[0].email

function zodPathToFieldName<TFormData>(
  // path: PropertyKey[],
  path: PathType,
  // path: readonly (string | number)[],
): DeepKeys<TFormData> {
  return path
    .map((part, index) => {
      if (typeof part === "number") return `[${part}]`;

      return index === 0 ? part : `.${part}`;
    })
    .join("") as DeepKeys<TFormData>;
}
