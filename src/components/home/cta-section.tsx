import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-secondary">
      <div className="w-full max-w-4xl mx-auto">
        <Card>
            <CardContent className="p-8 md:p-12 text-center">
                 <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Join Our Growing Community Today
                </h2>
                <p className="text-muted-foreground text-lg mb-6 max-w-2xl mx-auto">
                    Our introductory special includes 2 weeks of unlimited classes (in-studio and online) for just KES 2,500. It's the perfect opportunity to experience different teachers and styles.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg">
                        <Link href="/classes">Claim Intro Offer</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <Link href="/contact">Contact Us</Link>
                    </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-8">Your path to tranquility begins here. Visit us at TRM Mall, Nairobi.</p>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
