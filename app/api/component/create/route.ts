import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { ComponentService } from "@/services/component.service";
import { createComponentValidator } from "@/validators/component.validator";

export const POST = withApiHandler(async (request: Request) => {
  const user = await getRequiredSessionUser();
  const payload = createComponentValidator.parse(await request.json());
  const component = await ComponentService.create(user.id, payload);

  return apiSuccess({ component }, "Component created.", 201);
});
