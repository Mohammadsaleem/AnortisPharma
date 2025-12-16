import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
export const postApi = createApi({
  reducerPath: 'postApi',
  baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:8000/api'}),
  endpoints: (builder) => ({
    getAllPosts: builder.query({
      query: () => '/post',
    }),
    getPostById: builder.query({
      query: (id) => `/post/${id}`,
    }),
    createPost: builder.mutation({
      query: (newPost) => ({
        url: '/post',
        method: 'POST',
        body: newPost,
      }),
    }),
    updatePost: builder.mutation({
      query: ({id, ...updatedPost}) => ({
        url: `/post/${id}`,
        method: 'PUT',
        body: updatedPost,
      }),
    }),
    deletePost: builder.mutation({
      query: (id) => ({
        url: `/post/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
});
export const {
  useGetAllPostsQuery,
  useGetPostByIdQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = postApi;