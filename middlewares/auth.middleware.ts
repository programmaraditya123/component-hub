import { ApiError } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function getRequiredSessionUser() {
  const session = await auth();

  if (!session?.user?.id) {
    throw new ApiError(401, "Authentication required.");
  }

  return {
    id: session.user.id,
    role: session.user.role ?? "user",
    username: session.user.username,
  };
}

export async function getRequiredAdminUser() {
  const user = await getRequiredSessionUser();

  if (user.role !== "admin") {
    throw new ApiError(403, "Admin access required.");
  }

  return user;
}
