import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { ComponentService } from "@/services/component.service";
import { searchValidator } from "@/validators/component.validator";

export const GET = withApiHandler(async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const filters = searchValidator.parse(Object.fromEntries(searchParams));
  const result = await ComponentService.search(filters);

  return apiSuccess(result, "Search completed.");
});
