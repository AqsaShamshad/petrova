// GetCurrentUser.tsx
"use client";

import { useAppDispatch } from "@/hooks/reduxHooks";
import { setUser, authCheckComplete } from "@/redux/authSlice";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const GetCurrentUser = () => {
  const dispatch = useAppDispatch();

  useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      try {
        const { data } = await axios.get("/api/users/me");
        return data;
      } catch (error) {
        throw error;
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
    onSuccess: (data) => {
      dispatch(setUser(data));
    },
    onError: () => {
      dispatch(setUser(null));
    },
    onSettled: () => {
      dispatch(authCheckComplete());
    },
  });

  return null;
};

export default GetCurrentUser;