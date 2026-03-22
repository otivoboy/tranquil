import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PhilosophySection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12">
      <div className="w-full max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-up">
          Our Philosophy: Where Ancient Practice Meets Modern Science
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed animate-fade-up" style={{ animationDelay: '150ms' }}>
          At Tranquil Yoga Kenya, we believe that yoga is more than just
          physical postures—it's a transformative practice that harmonizes body,
          mind, and breath. Our approach combines traditional yoga wisdom with
          contemporary scientific understanding of movement, neurology, and
          rehabilitation. Each class is carefully crafted to not only improve
          flexibility and strength but also to reduce stress, enhance mental
          clarity, and cultivate inner peace amidst Nairobi's vibrant energy.
        </p>
      </div>
    </section>
  );
}
