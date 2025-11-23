import { useQuery, useQueryClient } from '@tanstack/react-query';
import { config } from '../config/config';

const AUTH_QUERY_KEY = 'auth';

export const initializeAuth = () => {
  const token = localStorage.getItem(config.token);
  const user = localStorage.getItem(config.user);
  const fakeToken = localStorage.getItem(config.fakeToken);
  const secretKey = localStorage.getItem(config.secretKey);

  return token && user && fakeToken && secretKey
    ? { token, user: JSON.parse(user), fakeToken, secretKey }
    : null;
};

export const useAuth = () => {
  return useQuery({
    queryKey: [AUTH_QUERY_KEY],
    queryFn: () => initializeAuth(),
    staleTime: Infinity,
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return () => {
    localStorage.clear();
    window.location.reload();
    queryClient.removeQueries({ queryKey: [AUTH_QUERY_KEY] });
  };
};
