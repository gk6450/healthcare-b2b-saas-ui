import { useEffect } from "react";
import { useAuthStore } from "@/shared/stores/authStore";
import { onAuthChange } from "@/shared/services/firebase";

export function useAuthListener() {
  const { setUser, setInitialized, setLoading } = useAuthStore();

  useEffect(() => {
    setLoading(true);
    const unsubscribe = onAuthChange((user) => {
      setUser(user);
      setInitialized(true);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setInitialized, setLoading]);
}

export function useUser() {
  return useAuthStore((state) => state.user);
}

export function useIsAuthenticated() {
  return useAuthStore((state) => !!state.user);
}
