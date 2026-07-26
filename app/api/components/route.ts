import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { ComponentService } from "@/services/component.service";
import { componentListValidator } from "@/validators/component.validator";

export const GET = withApiHandler(async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const filters = componentListValidator.parse(Object.fromEntries(searchParams));
  const result = await ComponentService.list(filters);

  return apiSuccess(result, "Components fetched.");
});
