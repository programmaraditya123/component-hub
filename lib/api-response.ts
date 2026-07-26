import { NextResponse } from "next/server";
import { ZodError } from "zod";

export type ApiSuccess<T> = {
  success: true;
  message: string;
  data: T;
};

export type ApiFailure = {
  success: false;
  message: string;
  errors?: unknown;
};

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: unknown,
  ) {
    super(message);
  }
}

export function apiSuccess<T>(data: T, message = "Success", status = 200) {
  return NextResponse.json<ApiSuccess<T>>({ success: true, message, data }, { status });
}

export function apiFailure(message: string, status = 500, errors?: unknown) {
  return NextResponse.json<ApiFailure>({ success: false, message, errors }, { status });
}

export function handleApiError(error: unknown) {
  if (error instanceof ApiError) {
    return apiFailure(error.message, error.statusCode, error.errors);
  }

  if (error instanceof ZodError) {
    return apiFailure("Validation failed", 422, error.flatten());
  }

  if (error instanceof Error) {
    return apiFailure(error.message, 500);
  }

  return apiFailure("Unexpected server error", 500);
}

export function withApiHandler<TArgs extends unknown[]>(
  handler: (...args: TArgs) => Promise<Response>,
) {
  return async (...args: TArgs) => {
    try {
      return await handler(...args);
    } catch (error) {
      return handleApiError(error);
    }
  };
}
