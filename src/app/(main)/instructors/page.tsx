import Image from "next/image";
import { Metadata } from "next";
import { instructors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Our Teachers - Tranquil Yoga Kenya",
  description:
    "Meet our certified yoga instructors - specialists in alignment, mobility, trauma-informed yoga, athlete rehab, and meditation.",
};

export default function InstructorsPage() {
  return (
    <div className="animate-fade-up">
      <section className="page-header px-4">
        <h1 className="page-title">Meet Our Teachers</h1>
        <p className="page-subtitle">
          Each teacher brings specialties: alignment, mobility,
          trauma-informed yoga, athlete rehab, and meditation guidance.
        </p>
      </section>

      <section className="py-12 md:py-16 px-6 md:px-12">
        <div className="w-full">
          {/* Top Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {instructors.map((instructor, index) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === instructor.imageId
              );
              return (
                <Card
                  key={instructor.id}
                  className="text-center overflow-hidden hover-lift group"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <CardContent className="p-6">
                    {image && (
                      <div className="relative mb-4 mx-auto w-32 h-32 rounded-2xl overflow-hidden">
                        <Image
                          src={image.imageUrl}
                          alt={instructor.name}
                          width={160}
                          height={160}
                          data-ai-hint={image.imageHint}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                    )}
                    <h3 className="font-bold text-lg text-foreground mb-1">
                      {instructor.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {instructor.title}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Detailed Bios */}
          <div className="space-y-16">
            <h3 className="text-3xl font-bold text-center">Teacher Profiles</h3>
            {instructors.map((instructor, index) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === instructor.imageId
              );
              const isEven = index % 2 === 0;

              return (
                <div
                  key={instructor.id}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
                >
                  <div
                    className={`md:col-span-1 ${
                      isEven ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={`Profile of ${instructor.name}`}
                        width={400}
                        height={400}
                        data-ai-hint={image.imageHint}
                        className="rounded-2xl shadow-lg w-full h-auto object-cover"
                      />
                    )}
                  </div>
                  <div
                    className={`md:col-span-2 ${
                      isEven ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <h4 className="text-2xl font-bold mb-4 text-primary">
                      {instructor.name}
                    </h4>
                    <p className="text-muted-foreground mb-4 whitespace-pre-line">
                      {instructor.bio}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {instructor.specialties.map((specialty) => (
                        <Badge key={specialty} variant="secondary">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
