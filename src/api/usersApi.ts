import api from "./axios";
import type { User } from "../types/user";

export const getUsersRequest = async (): Promise<User[]> => {
  const response = await api.get<{ users: User[] }>("/users");
  return response.data.users;
};

export const getUserRequest = async (id: number): Promise<User> => {
  const response = await api.get<{ user: User }>(`/users/${id}`);
  return response.data.user;
};