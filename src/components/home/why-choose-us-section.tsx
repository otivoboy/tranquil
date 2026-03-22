import { Award, Users, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: "Expert-Led Instruction",
    description: "Our certified instructors bring diverse specialties and undergo rigorous internal training. Small class sizes ensure personalized attention.",
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: "Flexible Practice Options",
    description: "From sunrise sessions to on-demand videos and hybrid classes, our schedule fits your modern lifestyle.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "A Welcoming, Inclusive Community",
    description: "Beyond the mat, we foster connection through socials, local retreats, and wellness initiatives.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12">
      <div className="w-full">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold animate-fade-up">
                Why Our Community Chooses Tranquil Yoga Kenya
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="hover-lift group animate-fade-up text-center"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="items-center">
                 <div className="p-4 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
