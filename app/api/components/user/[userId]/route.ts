import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { ComponentService } from "@/services/component.service";

type RouteContext = {
  params: Promise<{ userId: string }>;
};

export const GET = withApiHandler(async (_request: Request, context: RouteContext) => {
  const { userId } = await context.params;
  const components = await ComponentService.getUserComponents(userId);

  return apiSuccess({ components }, "User components fetched.");
});
