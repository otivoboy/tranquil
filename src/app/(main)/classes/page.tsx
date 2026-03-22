
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { yogaClasses } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Thermometer,
  Target,
  ToyBrick,
  Sparkles,
  Users,
  Award,
  BookOpen,
  Sprout,
  HeartPulse,
  BrainCircuit,
  Baby,
  ShieldCheck,
  Zap,
  Leaf,
  CheckCircle2,
  Tag,
  Gift,
} from "lucide-react";
import { classDetailsData } from "@/lib/class-details";

export const metadata: Metadata = {
  title: "Our Classes — Tranquil Yoga Kenya",
  description:
    "Explore our diverse yoga classes including Vinyasa Flow, Hatha Basics, Yin Restorative, and specialized workshops. All levels welcome with expert instruction.",
};

const classCategories = [
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    title: "Foundational Practices",
    description: "For those beginning their journey or returning to basics.",
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Dynamic & Strength Building",
    description: "For practitioners seeking challenge and heat.",
  },
  {
    icon: <Leaf className="w-8 h-8 text-primary" />,
    title: "Restorative & Therapeutic",
    description: "For recovery, deep relaxation, and nervous system regulation.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "Specialized & Thematic",
    description: "For focused exploration of specific aspects of practice.",
  },
];

const specialtyClasses = [
  {
    icon: <Baby className="w-6 h-6 text-primary" />,
    title: "Prenatal Yoga",
    description: "Gentle practice supporting women through all stages of pregnancy.",
  },
  {
    icon: <HeartPulse className="w-6 h-6 text-primary" />,
    title: "Yoga for Back Care",
    description: "Therapeutic practice for back pain prevention and management.",
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Yin Yang",
    description: "Balanced practice combining dynamic movement with deep stretching.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-primary" />,
    title: "Alignment Lab",
    description: "Workshop-style class focusing on specific posture groups.",
  },
];

const studioEtiquette = [
  "Arrive 10-15 minutes early to settle in.",
  "Silence your mobile devices upon entry.",
  "Inform the instructor of any injuries or concerns.",
  "Stay for the entire class, including final relaxation (savasana).",
  "Clean your props after use with the provided sprays.",
  "Respect the shared space and fellow practitioners.",
];

export default function ClassesPage() {
  return (
    <div className="animate-fade-up">
      <section className="page-header px-4">
        <h1 className="page-title">Our Classes: A Pathway to Transformation</h1>
        <p className="page-subtitle">
          At Tranquil Yoga Kenya, we believe every body has its own unique
          journey. Our comprehensive class offerings are designed to meet you
          exactly where you are.
        </p>
      </section>

      {/* Class Categories */}
      <section className="py-12 md:py-16 px-6 md:px-12 bg-secondary">
        <div className="w-full">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Class Categories
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {classCategories.map((category, index) => (
              <Card
                key={index}
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader className="items-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    {category.icon}
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Class Descriptions - CARD GRID */}
      <section className="py-12 md:py-16 px-6 md:px-12">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Signature Yoga Classes
            </h2>
            <p className="text-muted-foreground mt-4">
              Explore our core offerings. Click on a class for full details,
              benefits, and what to expect.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {yogaClasses.map((yogaClass) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === yogaClass.imageId
              );
              const details = (classDetailsData as any)[yogaClass.id];

              const levelDetail = details?.details.find((d:any) => d.label === 'Level');
              const focusDetail = details?.details.find((d:any) => d.label === 'Focus');

              return (
                <Card
                  key={yogaClass.id}
                  className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                >
                  <Link href={`/classes/${yogaClass.id}`} className="block h-full flex flex-col">
                    {image && (
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-primary/90 text-primary-foreground hover:bg-primary">
                            {levelDetail?.value || "All Levels"}
                          </Badge>
                        </div>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-2xl">{yogaClass.name}</CardTitle>
                      <CardDescription className="line-clamp-2 h-[3rem]">
                        {yogaClass.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      {focusDetail && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          {focusDetail.icon}
                          <span className="font-medium text-foreground">
                              Focus: {focusDetail.value}
                          </span>
                        </div>
                      )}
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full">
                        View Class Details
                      </Button>
                    </CardFooter>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialty Classes */}
      <section className="py-12 md:py-16 px-6 md:px-12 bg-secondary">
        <div className="w-full max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Additional Specialty Classes
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialtyClasses.map((item, index) => (
              <Card key={index} className="text-center hover-lift">
                <CardHeader className="items-center">
                  <div className="p-3 bg-primary/10 rounded-full">{item.icon}</div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Etiquette & Guide Section */}
      <section className="py-12 md:py-16 px-6 md:px-12">
        <div className="w-full max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">What to Bring & Studio Etiquette</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-3">We Provide:</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Premium eco-friendly yoga mats</li>
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> All necessary props</li>
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Filtered water & herbal tea</li>
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Showers & toiletries</li>
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Secure lockers (bring lock)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Please Bring:</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Comfortable clothing</li>
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Reusable water bottle</li>
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Small towel (optional)</li>
                    <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Open mind & positive energy</li>
                  </ul>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="font-semibold mb-3">Studio Etiquette:</h4>
                <ul className="space-y-2 text-muted-foreground text-sm list-disc list-inside">
                  {studioEtiquette.map((rule, i) => <li key={i}>{rule}</li>)}
                </ul>
              </div>
            </div>
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Beginner's Guide: Getting Started</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <p>Starting your yoga journey is an exciting step. Here are a few tips to make it smooth and enjoyable.</p>
                  <ul className="space-y-3">
                    <li className="flex gap-3"><Sprout className="w-5 h-5 text-primary mt-1 shrink-0" /> <div><strong>Start Gentle:</strong> Try Hatha Basics or Morning Flow for a great introduction.</div></li>
                    <li className="flex gap-3"><Award className="w-5 h-5 text-primary mt-1 shrink-0" /> <div><strong>Communicate:</strong> Let your instructor know you're new and mention any injuries.</div></li>
                    <li className="flex gap-3"><HeartPulse className="w-5 h-5 text-primary mt-1 shrink-0" /> <div><strong>Breathe:</strong> Focus on your breath over perfect poses. Yoga is a practice, not a performance.</div></li>
                    <li className="flex gap-3"><Users className="w-5 h-5 text-primary mt-1 shrink-0" /> <div><strong>Explore:</strong> Try different teachers and styles to find what resonates most with you.</div></li>
                  </ul>
                  <Button asChild className="w-full mt-6">
                    <Link href="/schedule">View Schedule &amp; Book</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

    