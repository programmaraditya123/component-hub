import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { UserService } from "@/services/user.service";

export const GET = withApiHandler(async () => {
  const user = await getRequiredSessionUser();
  const profile = await UserService.getCurrentUser(user.id);

  return apiSuccess({ user: profile }, "Current user fetched.");
});
