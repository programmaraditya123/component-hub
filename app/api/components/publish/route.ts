import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { ComponentService } from "@/services/component.service";
import { publishComponentValidator } from "@/validators/component.validator";

export const POST = withApiHandler(async (request: Request) => {
  const user = await getRequiredSessionUser();
  const payload = publishComponentValidator.parse(await request.json());
  const component = await ComponentService.publish(user.id, payload);

  return apiSuccess({ component }, payload.published ? "Component published." : "Component unpublished.");
});
