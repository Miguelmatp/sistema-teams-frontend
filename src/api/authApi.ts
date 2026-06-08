import api from "./axios";
import type { LoginResponse, AuthUser } from "../types/auth";
import type { UserProfile } from "../types/user";

export const loginRequest = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/login", {
    email,
    password,
  });

  return response.data;
};

export const getMeRequest = async (): Promise<AuthUser> => {
  const response = await api.get<{ user: AuthUser }>("/me");
  return response.data.user;
};

export const logoutRequest = async (): Promise<void> => {
  await api.post("/logout");
};

export interface UpdateMyProfilePayload {
  civil_status_id: number | null;
  first_name: string;
  last_name: string | null;
  district: string | null;
  phone: string | null;
  birth_date: string | null;
  hire_date: string | null;
  profile_photo: string | null;
  job_title: string | null;
}

export const updateMyProfileRequest = async (
  payload: UpdateMyProfilePayload
): Promise<UserProfile> => {
  const response = await api.put<{ profile: UserProfile }>("/me/profile", payload);

  return response.data.profile;
};
// export const updateMyProfileRequest = async (
//   payload: UpdateMyProfilePayload & { job_title?: string }
// ): Promise<UserProfile> => {
//   // Creamos formData para archivos
//   const formData = new FormData();
//   formData.append("first_name", payload.first_name);
//   formData.append("last_name", payload.last_name ?? "");
//   formData.append("district", payload.district ?? "");
//   formData.append("birth_date", payload.birth_date ?? "");
//   formData.append("hire_date", payload.hire_date ?? "");
//   if (payload.civil_status_id) {
//     formData.append("civil_status_id", String(payload.civil_status_id));
//   }
//   if (payload.profile_photo) {
//     formData.append("profile_photo", payload.profile_photo);
//   }
//   if (payload.job_title) {
//     formData.append("job_title", payload.job_title);
//   }

//   // Hacemos PUT directo
//   const response = await api.put<{ profile: UserProfile }>("/me/profile", formData, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });

//   return response.data.profile;
// };