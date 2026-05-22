import type { Role } from "./auth";

export interface UserProfile {
  id: number;
  user_id: number;
  civil_status_id: number | null;
  first_name: string;
  last_name: string | null;
  district: string | null;
  birth_date: string | null;
  hire_date: string | null;
  profile_photo: string | null;
}

export interface User {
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