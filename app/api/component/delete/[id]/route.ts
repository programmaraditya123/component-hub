import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { ComponentService } from "@/services/component.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const DELETE = withApiHandler(async (_request: Request, context: RouteContext) => {
  const user = await getRequiredSessionUser();
  const { id } = await context.params;
  const result = await ComponentService.delete(id, user.id);

  return apiSuccess(result, "Component deleted.");
});
