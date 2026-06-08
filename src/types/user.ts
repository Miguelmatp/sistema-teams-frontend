import type { Role } from "./auth";

export interface UserProfile {
  id: number;
  user_id: number;
  first_name?: string | null;
  last_name?: string | null;
  district?: string | null;
  birth_date?: string | null;
  hire_date?: string | null;
  civil_status_id?: number | null;
  profile_photo?: string | null;
  job_title?: string | null;
  phone?: string | null;
}

export interface Area {
  id: number;
  name: string;
  description?: string | null;
  status?: boolean | number;
}

export interface SubArea {
  id: number;
  area_id: number;
  name: string;
  description?: string | null;
  status?: boolean | number;
  area?: Area | null;
}

export interface User {
  id: number;
  role_id?: number | null;
  sub_area_id?: number | null;
  name: string;
  email: string;
  username: string | null;
  status: boolean;
  last_login_at?: string | null;
  role?: Role | null;
  profile?: UserProfile | null;
  sub_area?: SubArea | null;
}