export type AuthUser = {
  id: string;
  email: string;
  username: string;
  displayName: string;
  profileImage?: string;
  role: "user" | "admin";
};

export type AuthState = {
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;
};
