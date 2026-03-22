import { ShieldCheck, Bed, Brain, Dumbbell, HeartPulse, Smile } from "lucide-react";

const benefits = [
    { icon: <ShieldCheck className="w-6 h-6 text-primary" />, text: "73% reduction in stress and anxiety" },
    { icon: <Bed className="w-6 h-6 text-primary" />, text: "Improved sleep quality and duration" },
    { icon: <Brain className="w-6 h-6 text-primary" />, text: "Enhanced focus and productivity" },
    { icon: <Dumbbell className="w-6 h-6 text-primary" />, text: "Increased flexibility and joint mobility" },
    { icon: <HeartPulse className="w-6 h-6 text-primary" />, text: "Stronger core stability and alignment" },
    { icon: <Smile className="w-6 h-6 text-primary" />, text: "Greater emotional resilience" },
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12">
      <div className="w-full max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold animate-fade-up">
            Evidence-Based Benefits Our Students Experience
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
                <div key={index} className="flex flex-col items-center text-center animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                    <div className="p-4 bg-primary/10 rounded-full mb-4">
                        {benefit.icon}
                    </div>
                    <p className="font-semibold text-muted-foreground">{benefit.text}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
