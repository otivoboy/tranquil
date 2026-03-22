import { Metadata } from "next";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck, CalendarOff, HeartPulse, Users, CreditCard, Copyright, Scale, Edit } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms and Conditions — Tranquil Yoga Kenya",
  description:
    "Read the terms and conditions for participating in classes and using the services of Tranquil Yoga Kenya.",
  robots: "noindex, nofollow",
};

const termsSections = [
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: "1. Introduction",
    content: `Welcome to Tranquil Yoga Kenya ("we", "our", "us"). These Terms and Conditions govern your use of our website, participation in our yoga classes, workshops, and use of any of our services. By accessing our services, you agree to be bound by these terms.`,
  },
  {
    icon: <CalendarOff className="h-6 w-6 text-primary" />,
    title: "2. Class Bookings & Cancellations",
    content: `All classes must be booked in advance through our official website or booking app. Cancellations must be made at least 12 hours prior to the class start time to receive a full class credit. Late cancellations or no-shows will result in the forfeiture of the class credit, and will be charged to members on unlimited plans.`,
  },
  {
    icon: <HeartPulse className="h-6 w-6 text-primary" />,
    title: "3. Health and Safety",
    content: `You are responsible for ensuring you are physically and medically fit to participate in our classes. Please inform your instructor of any injuries, medical conditions, or if you are pregnant before each class begins. Participation is at your own risk. We are not liable for any injury sustained during classes.`,
  },
  {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: "4. Code of Conduct",
    content: `We strive to create a peaceful, safe, and respectful environment for all members and staff. We reserve the right to refuse service or ask anyone to leave who is disruptive, disrespectful, or behaves inappropriately. Please arrive on time and silence your mobile phone upon entering the studio.`,
  },
  {
    icon: <CreditCard className="h-6 w-6 text-primary" />,
    title: "5. Payments and Memberships",
    content: `All services must be paid for in advance. Class packs and memberships are non-refundable and non-transferable. Memberships will auto-renew according to the terms agreed upon at the time of purchase. Please refer to your membership agreement for specific billing and cancellation details.`,
  },
  {
    icon: <Copyright className="h-6 w-6 text-primary" />,
    title: "6. Intellectual Property",
    content: `All content on our website, including text, graphics, logos, and videos, is the property of Tranquil Yoga Kenya and is protected by copyright laws. This content may not be reproduced, distributed, or used for commercial purposes without our express written permission.`,
  },
  {
    icon: <Scale className="h-6 w-6 text-primary" />,
    title: "7. Governing Law",
    content: `These Terms shall be governed and construed in accordance with the laws of Kenya, without regard to its conflict of law provisions. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts of Kenya.`,
  },
  {
    icon: <Edit className="h-6 w-6 text-primary" />,
    title: "8. Changes to Terms",
    content: `We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new terms on this page. You are advised to review these Terms and Conditions periodically for any changes. Changes are effective when they are posted on this page.`,
  },
];

export default function TermsPage() {
  return (
    <div className="animate-fade-up">
      <section className="page-header px-4">
        <h1 className="page-title">Terms & Conditions</h1>
        <p className="page-subtitle">
          Please read these terms carefully before using our services. Your participation is subject to these conditions.
        </p>
      </section>

      <section className="py-12 md:py-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-8">
            {termsSections.map((section, index) => (
                <Card key={index} className="overflow-hidden" style={{ animationDelay: `${index * 120}ms` }}>
                    <CardHeader className="flex flex-row items-center gap-4 bg-secondary/30">
                        {section.icon}
                        <CardTitle className="text-xl">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <p className="text-muted-foreground leading-relaxed">
                            {section.content}
                        </p>
                    </CardContent>
                </Card>
            ))}

             <div className="text-center text-muted-foreground text-sm pt-8">
                <p><strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p>If you have any questions about these Terms, please contact us.</p>
            </div>
        </div>
      </section>
    </div>
  );
}
