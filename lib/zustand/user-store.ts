import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ResponseBodyDataType } from "../response/types";

type UserStore = {
  user: ResponseBodyDataType["user"];
  setUser: (user: ResponseBodyDataType["user"]) => void;
};

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: {},
      setUser: (user: ResponseBodyDataType["user"]) =>
        set({
          user: {
            ...get().user,
            ...user,
          },
        }),
    }),
    {
      name: "user-store", // name of the item in the storage (must be unique)
      //   storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    },
  ),
);
