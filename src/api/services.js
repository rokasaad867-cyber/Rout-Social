import { api, payload } from "./client";
export const authApi = {
  signup: async (values) => payload(await api.post("/users/signup", values)),
  signin: async ({ email, password }) =>
    payload(
      await api.post("/users/signin", {
        [email.includes("@") ? "email" : "username"]: email,
        password,
      }),
    ),
  profile: async () => payload(await api.get("/users/profile-data")),
  changePassword: async (values) =>
    payload(await api.patch("/users/change-password", values)),
  uploadPhoto: async (file) => {
    const form = new FormData();
    form.append("photo", file);
    return payload(await api.put("/users/upload-photo", form));
  },
};
export const postApi = {
  feed: async (page = 1) =>
    (await api.get("/posts/feed", { params: { only: "all", page, limit: 10 } }))
      .data,
  mine: async (id, page = 1) =>
    (await api.get(`/users/${id}/posts`, { params: { page, limit: 10 } })).data,
  one: async (id) => payload(await api.get(`/posts/${id}`)),
  create: async (body, image) => {
    const form = new FormData();
    form.append("body", body);
    if (image) form.append("image", image);
    return payload(await api.post("/posts", form));
  },
  update: async (id, body, image) => {
    const form = new FormData();
    form.append("body", body);
    if (image) form.append("image", image);
    return payload(await api.put(`/posts/${id}`, form));
  },
  remove: async (id) => payload(await api.delete(`/posts/${id}`)),
  like: async (id) => payload(await api.put(`/posts/${id}/like`)),
};
export const commentApi = {
  list: async (postId, page = 1) =>
    (
      await api.get(`/posts/${postId}/comments`, {
        params: { page, limit: 10 },
      })
    ).data,
  create: async (postId, content) => {
    const form = new FormData();
    form.append("content", content);
    return payload(await api.post(`/posts/${postId}/comments`, form));
  },
  update: async (postId, id, content) => {
    const form = new FormData();
    form.append("content", content);
    return payload(await api.put(`/posts/${postId}/comments/${id}`, form));
  },
  remove: async (postId, id) =>
    payload(await api.delete(`/posts/${postId}/comments/${id}`)),
};
