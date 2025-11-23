import { useInfiniteQuery } from '@tanstack/react-query';
import { apiClient } from '../../config/api-gateway';
import { createApiConfig } from '../../config/api-config';
import { APIRoutes } from '../../config/api-routes';

const blogApiConfig = createApiConfig(APIRoutes.blog, 'blog');

export const useGetBlogs = blogApiConfig.useGetAll;

export const useGetBlogById = blogApiConfig.useGetById;

export const useUpdateBlog = blogApiConfig.useUpdate;

export const useCreateBlog = blogApiConfig.useCreate;

export const useDeleteBlog = blogApiConfig.useDelete;

export const useGetBlogsInfinite = (
  queryParams?: Record<string, string | number | boolean>
) => {
  const LIMIT = 10;

  return useInfiniteQuery({
    queryKey: [
      APIRoutes.blog,
      'infinite',
      queryParams ? JSON.stringify(queryParams) : 'all',
    ],
    queryFn: async ({ pageParam = 0 }) => {
      const params = {
        limit: LIMIT,
        offset: pageParam * LIMIT,
        ...queryParams,
      };

      const response = await apiClient.get(`/${APIRoutes.blog}`, {
        params,
      });

      return {
        data: response.data.data || [],
        pagination: response.data.pagination || {},
        nextOffset: response.data.pagination?.hasMore
          ? pageParam + 1
          : undefined,
      };
    },
    getNextPageParam: (lastPage) => lastPage.nextOffset,
    initialPageParam: 0,
  });
};
