// src/api/preferencesApi.ts
import api from "./axios";
import type { UserPreferences } from "../types/preferences";

// Obtener preferencias
export const getUserPreferencesRequest = async (
  userId: number
): Promise<UserPreferences> => {
  const response = await api.get<{ preferences: UserPreferences }>(
    `/users/${userId}/preferences`
  );
  return response.data.preferences;
};

// Actualizar preferencias
export const updateUserPreferencesRequest = async (
  userId: number,
  preferences: UserPreferences
): Promise<UserPreferences> => {
  const response = await api.put<{ preferences: UserPreferences }>(
    `/users/${userId}/preferences`,
    preferences
  );
  return response.data.preferences;
};