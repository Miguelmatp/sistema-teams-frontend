import type { UserProfile } from "./user";

export interface Role {
  id: number;
  name: "superadmin" | "admin" | "user";
  description: string | null;
}

export interface AuthUser {
  id: number;
  role_id: number | null;
  sub_area_id: number | null;
  name: string;
  email: string;
  username: string | null;
  status: boolean;
  last_login_at: string | null;
  role: Role | null;
  profile: UserProfile | null;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: AuthUser;
}