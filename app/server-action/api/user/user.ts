import { createApiConfig } from '../../config/api-config';
import { APIRoutes } from '../../config/api-routes';
import { IUSER } from './user.type';

const userApi = createApiConfig<IUSER>(APIRoutes.user, 'user', [
  'users',
  'posts',
]);

// Export the hooks with the specific names you want
export const useGetUser = userApi.useGetAll;
export const useGetUserById = userApi.useGetById;
export const useUpdateUser = userApi.useUpdate;
export const useDeleteUser = userApi.useDeleteByQuery;
export const useDeleteUserWithQuery = userApi.useDeleteWithQuery;
