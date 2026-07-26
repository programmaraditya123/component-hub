import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { UserService } from "@/services/user.service";
import { updateUserValidator } from "@/validators/user.validator";

export const PUT = withApiHandler(async (request: Request) => {
  const user = await getRequiredSessionUser();
  const payload = updateUserValidator.parse(await request.json());
  const updatedUser = await UserService.updateProfile(user.id, payload);

  return apiSuccess({ user: updatedUser }, "Profile updated.");
});

export const PATCH = PUT;
