export type UserRole = "admin" | "instructor" | "student";
export type UserStatus = "active" | "inactive" | "suspended";

export interface User {
  _id: string;
  firstName: string;
  lastName?: string;
  email: string;
  role: UserRole;
  status?: UserStatus;
  profileImage?: string;
  dateOfBirth?: string;
  contactNumber?: string;
  gender?: string;
  about?: string;
}
