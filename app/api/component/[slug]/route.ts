import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { ComponentService } from "@/services/component.service";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export const GET = withApiHandler(async (_request: Request, context: RouteContext) => {
  const { slug } = await context.params;
  const component = await ComponentService.getBySlug(slug);

  return apiSuccess(component, "Component fetched.");
});
