import { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact — Tranquil Yoga Kenya",
  description:
    "Get in touch with us for questions, class bookings, or to learn more about our yoga community.",
};

const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5 text-primary" />,
    title: "Address",
    lines: ["TRM, Mall", "Nairobi, Kenya"],
  },
  {
    icon: <Phone className="w-5 h-5 text-primary" />,
    title: "Phone",
    lines: ["+254 729 824 368"],
  },
  {
    icon: <Mail className="w-5 h-5 text-primary" />,
    title: "Email",
    lines: ["tranquilyogakenya@gmail.com"],
  },
  {
    icon: <Clock className="w-5 h-5 text-primary" />,
    title: "Studio Hours",
    lines: ["Mon — Fri: 6am — 9pm", "Sat: 8am — 6pm", "Sun: 9am — 5pm"],
  },
];

export default function ContactPage() {
  return (
    <div className="animate-fade-up">
      <section className="page-header px-4">
        <h1 className="page-title">Contact & Bookings</h1>
        <p className="page-subtitle">
          Send us a message, ask questions, or book your first class. We're
          here to support your yoga journey every step of the way.
        </p>
      </section>

      <section className="py-12 md:py-16 px-6 md:px-12">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Send us a message
                  </h3>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card className="animate-fade-up" style={{ animationDelay: '120ms' }}>
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-6 text-foreground">
                    Studio Information
                  </h3>
                  <div className="space-y-6 text-muted-foreground">
                    {contactInfo.map((item, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0 mt-1">
                          {item.icon}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground mb-1">
                            {item.title}
                          </p>
                          {item.lines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Visit Our Studio
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Located in the heart of the wellness district, our beautiful
                  studio features natural lighting, premium equipment, and a
                  peaceful atmosphere perfect for your practice.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/gallery">View Studio Photos</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
