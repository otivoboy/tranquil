"use server";

import { z } from "zod";
import { automatedScheduleSuggestions } from "@/ai/flows/automated-schedule-suggestions";

const SuggestionsSchema = z.object({
  attendanceHistory: z.string().min(10, { message: "Attendance history is too short." }),
  instructorAvailability: z.string().min(10, { message: "Instructor availability is too short." }),
});

export type FormState = {
  suggestions: string | null;
  reasoning: string | null;
  errors: {
    attendanceHistory?: string[];
    instructorAvailability?: string[];
    _form?: string;
  } | null;
};

export async function getSuggestions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = SuggestionsSchema.safeParse({
    attendanceHistory: formData.get("attendanceHistory"),
    instructorAvailability: formData.get("instructorAvailability"),
  });

  if (!validatedFields.success) {
    return {
      suggestions: null,
      reasoning: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await automatedScheduleSuggestions({
      attendanceHistory: validatedFields.data.attendanceHistory,
      instructorAvailability: validatedFields.data.instructorAvailability,
    });
    
    if (result && result.suggestions) {
      return {
        suggestions: result.suggestions,
        reasoning: result.reasoning,
        errors: null,
      };
    } else {
       return {
        suggestions: null,
        reasoning: null,
        errors: { _form: "The AI model did not return a valid response. Please try again." },
      };
    }
  } catch (error) {
    console.error("AI flow error:", error);
    return {
      suggestions: null,
      reasoning: null,
      errors: { _form: "An unexpected error occurred. Please try again later." },
    };
  }
}
