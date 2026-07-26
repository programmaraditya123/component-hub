import { apiSuccess, withApiHandler } from "@/lib/api-response";
import { getRequiredSessionUser } from "@/middlewares/auth.middleware";
import { ComponentService } from "@/services/component.service";
import { componentPreviewValidator } from "@/validators/component.validator";

export const POST = withApiHandler(async (request: Request) => {
  await getRequiredSessionUser();
  const payload = componentPreviewValidator.parse(await request.json());
  const preview = await ComponentService.preview(payload);

  return apiSuccess({ preview }, "Preview prepared.");
});
