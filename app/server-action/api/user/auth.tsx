import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../config/api-gateway';
import { toast } from 'react-toastify';
import { config } from '@/app/config/config';
import { createApiConfig } from '../../config/api-config';
import { APIRoutes } from '../../config/api-routes';

type TLogin = {
  email: string;
  password: string;
  username?: string;
  redirectUrl?: string;
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['users'],
    mutationFn: async (userData: TLogin) => {
      const { redirectUrl, ...loginPayload } = userData;
      const response = await apiClient.post('/login', loginPayload, {
        headers: { 'Content-Type': 'application/json' },
      });
      return { ...response.data, redirectUrl };
    },

    onSuccess: (data, variables) => {
      // Store auth data in localStorage
      const userData = data?.data?.[0];
      localStorage.setItem(config.token, data?.token);
      localStorage.setItem(config.user, JSON.stringify(userData));
      localStorage.setItem(
        config.fakeToken,
        'F1L22S.eLA000c2Vy2N.lIjoic3VwZXJhZG-iJTaG-HVkaW9uZXBhbC5jb20iL'
      );
      localStorage.setItem(config.secretKey, 'HVkaW9uZXBhbC5jb20iL');

      toast.success('Login Successful');

      // Update React Query cache to match initializeAuth structure
      // This ensures the auth state is immediately available
      queryClient.setQueryData(['auth'], {
        token: data.token,
        user: userData,
        fakeToken:
          'F1L22S.eLA000c2Vy2N.lIjoic3VwZXJhZG-iJTaG-HVkaW9uZXBhbC5jb20iL',
        secretKey: 'HVkaW9uZXBhbC5jb20iL',
      });

      // Refetch auth query to ensure components using useAuth get the updated data
      queryClient.refetchQueries({ queryKey: ['auth'] });

      // Navigate after auth state is updated
      // Use window.location for reliable navigation after state updates
      const redirectUrl = data.redirectUrl || variables.redirectUrl || '/blog';
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 100);
    },
  });
};

//signup
const useSignup = createApiConfig(
  APIRoutes.register,
  'register',
  ['register'],
  true
);

export const useCreateUser = useSignup.useCreate;
