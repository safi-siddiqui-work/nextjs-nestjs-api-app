"use client";

import { getSessionCookie } from "@/lib/cookies/session";
import { ComponentProps, useEffect, useState } from "react";

export const AuthClientUser = ({ children }: ComponentProps<"div">) => {
  const [a, b] = useState(false);
  useEffect(() => {
    getSessionCookie()?.then((res) => {
      if (res?.success) b(true);
    });
  }, []);

  return a ? children : undefined;
};

export const AuthClientGuest = ({ children }: ComponentProps<"div">) => {
  const [a, b] = useState(false);
  useEffect(() => {
    getSessionCookie()?.then((res) => {
      if (res?.success) b(true);
    });
  }, []);

  return a ? undefined : children;
};

// export const AuthClientUser = ({ children }: ComponentProps<"div">) => {
//   const queryClient = useQueryClient();
//   const query = useQuery({
//     queryKey: [TanstackQueryKeys?.sessionCookie],
//     queryFn: () => {
//       return getSessionCookie();
//     },
//     staleTime: 1000 * 60 * 24, // 1 day
//   });

//   useEffect(() => {
//     getSessionCookie()?.then((res) => {
//       if (res?.success) {

//         queryClient?.invalidateQueries({
//           queryKey: [TanstackQueryKeys?.themeCookie],
//         });
//       }
//     });
//   }, [queryClient]);

//   // const [a, b] = useState(false);
//   // useEffect(() => {
//   //   getSessionCache()?.then((res) => {
//   //     b(true);
//   //   });
//   // }, []);

//   return query?.data?.success ? children : undefined;
// };
