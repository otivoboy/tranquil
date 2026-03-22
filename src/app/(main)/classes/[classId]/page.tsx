
import { notFound } from "next/navigation";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { yogaClasses } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { classDetailsData } from "@/lib/class-details";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  params: { classId: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const yogaClass = yogaClasses.find((c) => c.id === params.classId);

  if (!yogaClass) {
    return {
      title: "Class Not Found",
    };
  }

  return {
    title: `${yogaClass.name} — Tranquil Yoga Kenya`,
    description: yogaClass.description,
  };
}

export default function ClassDetailsPage({ params }: Props) {
  const yogaClass = yogaClasses.find((c) => c.id === params.classId);
  const details = (classDetailsData as any)[params.classId];
  const image = PlaceHolderImages.find((img) => img.id === yogaClass?.imageId);

  if (!yogaClass || !details) {
    notFound();
  }

  return (
    <div className="animate-fade-up">
      <section className="relative h-80">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 py-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="page-title text-white">{yogaClass.name}</h1>
            <p className="page-subtitle text-white/90">{yogaClass.description}</p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">What to Expect</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{details.whatToExpect}</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Benefits</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{details.benefits}</p>
              </div>
            </div>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Class Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {details.details.map((detail: { icon: React.ReactNode; label: string; value: string }, i: number) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="text-primary mt-1 flex-shrink-0">{detail.icon}</div>
                      <div>
                        <p className="text-xs text-muted-foreground">{detail.label}</p>
                        <p className="font-semibold">{detail.value}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// This function allows Next.js to generate static pages for each class
export async function generateStaticParams() {
  return yogaClasses.map((yogaClass) => ({
    classId: yogaClass.id,
  }));
}
