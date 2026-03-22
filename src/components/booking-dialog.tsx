"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const bookingSchema = z.object({
  className: z.string().min(1, "Class name is required"),
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email"),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

type BookingDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  className?: string;
};

export function BookingDialog({
  isOpen,
  onOpenChange,
  className,
}: BookingDialogProps) {
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      className: className || "",
      name: "",
      email: "",
    },
  });
  
  // Update default value if className prop changes
  if (className && form.getValues("className") !== className) {
    form.reset({ className });
  }

  const onSubmit = (data: BookingFormValues) => {
    // Simulate booking
    console.log("Booking submitted:", data);
    onOpenChange(false);
    toast({
      title: "Booking Confirmed!",
      description: `Your spot for ${data.className} has been reserved.`,
    });
    form.reset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Book a Class</DialogTitle>
          <DialogDescription>
            Complete the form below to reserve your spot.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="className"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Class</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Vinyasa Flow" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Reserve Spot</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
