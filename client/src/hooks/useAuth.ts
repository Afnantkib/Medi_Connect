import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";

export function useAuth() {
  const { data: user, isLoading, error } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false, // Don't retry at all
    refetchInterval: false, // Don't automatically refetch
    refetchOnWindowFocus: false, // Don't refetch on window focus
    refetchOnMount: false, // Don't refetch on component mount
    refetchOnReconnect: false, // Don't refetch on network reconnect
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
  });

  const isUnauthorized = error && isUnauthorizedError(error as Error);

  return {
    user,
    isLoading: isLoading && !isUnauthorized,
    isAuthenticated: !!user && !isUnauthorized,
  };
}
