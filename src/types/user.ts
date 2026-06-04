import type { Role } from "./auth";

export interface UserProfile {
  id: number;
  user_id: number;
  first_name?: string;
  last_name?: string;
  district?: string;
  birth_date?: string;
  hire_date?: string;
  civil_status_id?: number;
  profile_photo?: string;
  job_title?: string; // <- agrega esto
}
export interface SubArea {
  id: number;
  name: string;
  area?: {
    id: number;
    name: string;
  };
}

export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  status: boolean;
  role?: Role;
  profile?: UserProfile; // <- ahora tiene job_title
  subArea?: SubArea;
}