import { Types } from "mongoose";

export function assertObjectId(value: string, label = "id") {
  if (!Types.ObjectId.isValid(value)) {
    throw new Error(`Invalid ${label}.`);
  }

  return new Types.ObjectId(value);
}

export function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function sanitizeText(value: string) {
  return value.replace(/[<>]/g, "").trim();
}

export function normalizeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
