
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { schedule, yogaClasses } from "@/lib/data";

const AnimatedCounter = ({ target }: { target: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return <span className="text-2xl font-bold">{count.toLocaleString()}</span>;
};

const UpcomingClass = () => {
  const [nextClass, setNextClass] = useState<string>("Loading next class...");

  useEffect(() => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const now = new Date();
    const currentDayIndex = now.getDay();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    // Search for the next class, starting from today
    for (let i = 0; i < 7; i++) {
      const dayIndex = (currentDayIndex + i) % 7;
      const dayName = days[dayIndex];
      
      const dayClasses = schedule
        .filter(c => c.day === dayName)
        .sort((a,b) => {
            const timeA = parseInt(a.time.split(':')[0]) * 60 + parseInt(a.time.split(':')[1].split(' ')[0]);
            const timeB = parseInt(b.time.split(':')[0]) * 60 + parseInt(b.time.split(':')[1].split(' ')[0]);
            return timeA - timeB;
        });

      for (const cls of dayClasses) {
        const [startTime] = cls.time.split(' — ');
        const [startHours, startMinutes] = startTime.split(':').map(Number);
        const classStartTime = startHours * 60 + startMinutes;
        
        if (i > 0) {
           const yogaClass = yogaClasses.find(yc => yc.id === cls.classId);
           if (yogaClass) {
             setNextClass(`Upcoming: ${yogaClass.name} • ${dayName} at ${startTime}`);
             return;
           }
        }

        if (classStartTime > currentTime) {
           const yogaClass = yogaClasses.find(yc => yc.id === cls.classId);
           if (yogaClass) {
             setNextClass(`Upcoming: ${yogaClass.name} • Today at ${startTime}`);
             return;
           }
        }
      }
    }
    
    setNextClass("Check schedule for next week's classes!");
  }, []);

  return <div className="text-sm font-semibold">{nextClass}</div>;
};

const CurrentTime = () => {
    const [time, setTime] = useState("--:--");
    useEffect(() => {
        const update = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        update();
        const timer = setInterval(update, 60000);
        return () => clearInterval(timer);
    }, []);
    return <span id="currentTime">{time}</span>;
}

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === "hero-main-image"
  );

  return (
    <section className="py-16 md:py-24 px-6 md:px-12">
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-up text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tighter">
              Find calm.{" "}
              <span className="text-primary">Build strength.</span> Move with
              purpose.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Tranquil Yoga — in-studio & online classes for every body. Live
              schedules, on-demand programs and guided workshops.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
              <Button asChild size="lg">
                <Link href="/classes">
                  See Classes <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 md:gap-6 pt-8">
              <Card className="text-center">
                <CardContent className="p-4">
                  <AnimatedCounter target={1250} />
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Happy students
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <AnimatedCounter target={28} />
                  <p className="text-xs sm:text-sm text-muted-foreground">Weekly classes</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <AnimatedCounter target={8} />
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Instructors
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="relative animate-scale-in">
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              {heroImage ? (
                <div className="relative aspect-video">
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    priority
                    data-ai-hint={heroImage.imageHint}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-muted animate-pulse" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row gap-3 justify-between items-center">
                <Card className="bg-black/40 backdrop-blur-sm border-white/10 text-white">
                  <CardContent className="p-3">
                    <UpcomingClass />
                  </CardContent>
                </Card>
                <Card className="hidden md:block bg-black/40 backdrop-blur-sm border-white/10 text-white">
                  <CardContent className="p-3">
                    <div className="text-sm font-semibold">
                      Local time: <CurrentTime />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
