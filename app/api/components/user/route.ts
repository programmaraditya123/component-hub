import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { ComponentService } from "@/services/component.service";

export const GET = withApiHandler(async () => {
  const user = await getRequiredSessionUser();
  const components = await ComponentService.getUserComponents(user.id);

  return apiSuccess({ components }, "User components fetched.");
});
