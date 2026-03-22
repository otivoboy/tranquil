import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Zap, Leaf, BrainCircuit, Waves, Baby } from "lucide-react";

const programs = [
  {
    icon: <GraduationCap className="w-8 h-8 text-primary" />,
    title: "Beginner Foundations Program",
    description: "Our 4-week program introduces fundamental principles of alignment, breath, and basic postures in a supportive, judgment-free environment.",
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Dynamic Vinyasa Flow",
    description: "Link breath with movement in creative sequences that build heat, strength, and fluidity, with options for all fitness levels.",
  },
  {
    icon: <Leaf className="w-8 h-8 text-primary" />,
    title: "Restorative & Yin Yoga",
    description: "Deep connective tissue release through long-held passive poses, using props to support complete relaxation and stress reduction.",
  },
];

const workshops = [
    { icon: <BrainCircuit className="w-5 h-5 text-primary" />, name: "Anatomy of Yoga" },
    { icon: <Waves className="w-5 h-5 text-primary" />, name: "Breathwork Intensive" },
    { icon: <Baby className="w-5 h-5 text-primary" />, name: "Prenatal & Postnatal Yoga" },
    { icon: <Zap className="w-5 h-5 text-primary" />, name: "Yoga for Athletes" },
]

export function ProgramsSection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-secondary">
      <div className="w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold animate-fade-up">
            Yoga Programs for Every Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="hover-lift group animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                    {program.icon}
                </div>
                <CardTitle>{program.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  {program.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-6">Specialty Workshops</h3>
            <div className="flex flex-wrap justify-center gap-6">
                {workshops.map((workshop, index) => (
                    <div key={index} className="flex items-center gap-3 bg-card p-3 rounded-lg border">
                        {workshop.icon}
                        <span className="font-semibold text-muted-foreground">{workshop.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
