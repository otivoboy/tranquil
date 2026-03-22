"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getSuggestions, type FormState } from "./actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const initialState: FormState = {
  suggestions: null,
  reasoning: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Generating Suggestions..." : "Generate Suggestions"}
    </Button>
  );
}

const attendancePlaceholder = `Example:
- Vinyasa Flow (Mon 7:00 AM, Liam): 15 attendees
- Hatha Basics (Tue 5:30 PM, Jackie): 5 attendees
- Power Yoga (Wed 6:15 AM, Liam): 20 attendees (often full)
- Yin Restorative (Fri 8:00 PM, Maria): 8 attendees (requests for earlier time)
...`;

const availabilityPlaceholder = `Example:
- Jackie: Available Mon/Tue/Thu afternoons
- Liam: Available Mon/Wed/Fri mornings before 8 AM
- Maria: Available Mon/Wed/Fri evenings, Tue mornings
...`;


export function OptimizerForm() {
  const [state, formAction] = useFormState(getSuggestions, initialState);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Input Data</CardTitle>
          <CardDescription>
            Provide attendance history and instructor availability to get schedule suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="attendanceHistory">Class Attendance History</Label>
              <Textarea
                id="attendanceHistory"
                name="attendanceHistory"
                placeholder={attendancePlaceholder}
                rows={10}
                required
              />
              {state.errors?.attendanceHistory && (
                <p className="text-sm text-destructive">{state.errors.attendanceHistory.join(", ")}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="instructorAvailability">Instructor Availability</Label>
              <Textarea
                id="instructorAvailability"
                name="instructorAvailability"
                placeholder={availabilityPlaceholder}
                rows={10}
                required
              />
               {state.errors?.instructorAvailability && (
                <p className="text-sm text-destructive">{state.errors.instructorAvailability.join(", ")}</p>
              )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Suggestions</CardTitle>
             <CardDescription>
              Proposed schedule changes to optimize class attendance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.suggestions ? (
              <div className="prose prose-invert max-w-none text-muted-foreground whitespace-pre-line">
                <p>{state.suggestions}</p>
              </div>
            ) : (
              <p className="text-muted-foreground italic">Suggestions will appear here after generation.</p>
            )}
          </CardContent>
        </Card>
        <Card>
           <CardHeader>
            <CardTitle>Reasoning</CardTitle>
            <CardDescription>
              The logic behind the suggested changes.
            </CardDescription>
          </CardHeader>
          <CardContent>
             {state.reasoning ? (
              <div className="prose prose-invert max-w-none text-muted-foreground whitespace-pre-line">
                <p>{state.reasoning}</p>
              </div>
            ) : (
              <p className="text-muted-foreground italic">Reasoning will appear here.</p>
            )}
          </CardContent>
        </Card>
         {state.errors?._form && (
          <Alert variant="destructive" className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              {state.errors._form}
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
