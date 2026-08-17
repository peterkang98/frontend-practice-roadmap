const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API_URL = {
  posts: `/${BASE_URL}/posts`,
  post: (id: number | string) => `/${BASE_URL}/posts/${id}`,
  comments: (postId: number | string) => `/${BASE_URL}posts/${postId}/comments`,
}
