import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { ComponentService } from "@/services/component.service";
import { updateComponentValidator } from "@/validators/component.validator";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const GET = withApiHandler(async (_request: Request, context: RouteContext) => {
  const user = await getRequiredSessionUser();
  const { id } = await context.params;
  const component = await ComponentService.getOwnedComponent(id, user.id);

  return apiSuccess({ component }, "Component fetched.");
});

export const PUT = withApiHandler(async (request: Request, context: RouteContext) => {
  const user = await getRequiredSessionUser();
  const { id } = await context.params;
  const payload = updateComponentValidator.parse(await request.json());
  const component = await ComponentService.update(id, user.id, payload);

  return apiSuccess({ component }, "Component updated.");
});

export const DELETE = withApiHandler(async (_request: Request, context: RouteContext) => {
  const user = await getRequiredSessionUser();
  const { id } = await context.params;
  const result = await ComponentService.delete(id, user.id);

  return apiSuccess(result, "Component deleted.");
});
