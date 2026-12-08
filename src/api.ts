import { API_BASE_URL, DEPARTMENT_ID } from "./config";

export type SubmissionInput = {
  firstName: string;
  lastName: string;
  email: string;
  ratings: Record<string, number>;
  comments?: string;
};

export async function submitFeedback(input: SubmissionInput): Promise<{ alreadySubmitted: boolean }> {
  if (!API_BASE_URL || API_BASE_URL.includes("YOUR-RENDER-SERVICE")) {
    throw new Error("The feedback service has not been connected yet. Please try again later.");
  }

  let response: Response;
  try {
    response = await fetch(API_BASE_URL + "/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        department: DEPARTMENT_ID,
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        email: input.email.trim().toLowerCase(),
        ratings: input.ratings,
        comments: input.comments?.trim() || ""
      })
    });
  } catch {
    throw new Error("We could not connect to the feedback service. Please check your connection and try again.");
  }

  const result = await response.json().catch(() => ({} as { error?: string }));
  if (response.status === 409) return { alreadySubmitted: true };
  if (!response.ok) {
    throw new Error(result.error || "Your feedback could not be submitted. Please try again.");
  }
  return { alreadySubmitted: false };
}