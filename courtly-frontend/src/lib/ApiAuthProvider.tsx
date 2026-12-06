import { useAuth } from "@clerk/react";
import { useEffect, useState, type ReactNode } from "react";
import { api } from "./api.ts";

export default function ApiAuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { isLoaded, getToken } = useAuth();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;

    const interceptorId = api.interceptors.request.use(async (config) => {
      const token = await getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });

    setReady(true);

    return () => {
      api.interceptors.request.eject(interceptorId);
    };
  }, [isLoaded, getToken]);

  if (!ready) return null;

  return children;
}