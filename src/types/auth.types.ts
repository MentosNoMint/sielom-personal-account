import { UserRole } from "@/types/role.types";

export interface BackendAuthUser {
  id: string;
  phone_number: string;
  telegram_id?: string;
  one_c_user_id: string;
  one_c_group_id: string;
  full_name: string;
  status: string;
  group_name: string;
  one_c_synced_at: string;
  created_at: string;
  updated_at: string;
}

export interface AuthUser {
  fullName: string;
  status: UserRole;
  phoneNumber: string;
  group: string;
  groupId: string;
  userId: string;
}

export const isUserRole = (role: string): role is UserRole => {
  return role === "Студент" || role === "Преподаватель";
};

export const normalizeAuthUser = (user: BackendAuthUser): AuthUser => ({
  fullName: user.full_name,
  status: isUserRole(user.status) ? user.status : "Студент",
  phoneNumber: user.phone_number,
  group: user.group_name,
  groupId: user.one_c_group_id,
  userId: user.one_c_user_id,
});
