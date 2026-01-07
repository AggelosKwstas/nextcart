import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export async function handleRequest(promise) {
  try {
    const data = await promise;
    return { success: true, data };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, error: error.message || "Internal Server Error" };
  }
}

export async function handleRequestOrNotFound(promise) {
  try {
    const data = await promise;

    if (data === null || data === undefined) {
      return { success: false, error: "Not found", code: 404 };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, error: error.message || "Internal Server Error" };
  }
}
