
"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { schedule, yogaClasses, instructors } from "@/lib/data";

type FullScheduleItem = {
  id: string;
  day: string;
  classId: string;
  time: string;
  instructorId: string;
  className: string;
  level: string;
  instructorName: string;
  localTime: string;
};

const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const processSchedule = () => {
  return schedule.map(entry => {
    const yogaClass = yogaClasses.find(c => c.id === entry.classId);
    const instructor = instructors.find(i => i.id === entry.instructorId);

    const [startTime, endTime] = entry.time.split(' — ');
    
    const startDateTime = new Date();
    const [startHour, startMinute] = startTime.split(':').map(Number);
    startDateTime.setHours(startHour, startMinute, 0, 0);

    const endDateTime = new Date();
    const [endHour, endMinute] = endTime.split(':').map(Number);
    endDateTime.setHours(endHour, endMinute, 0, 0);

    return {
      ...entry,
      className: yogaClass?.name || 'Unknown Class',
      level: yogaClass?.level || 'N/A',
      instructorName: instructor?.name || 'Unknown Instructor',
      localTime: `${startDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — ${endDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    }
  });
};


export default function SchedulePage() {
  const [fullSchedule, setFullSchedule] = useState<FullScheduleItem[]>([]);

  useEffect(() => {
    // Process schedule on the client-side to access user's local time
    setFullSchedule(processSchedule());
  }, []);

  const groupedSchedule = fullSchedule.reduce((acc, item) => {
    (acc[item.day] = acc[item.day] || []).push(item);
    return acc;
  }, {} as Record<string, FullScheduleItem[]>);

  // Sort the days of the week in order
  const sortedDays = Object.keys(groupedSchedule).sort((a, b) => dayOrder.indexOf(a) - dayOrder.indexOf(b));

  return (
    <>
      <div className="animate-fade-up">
        <section className="page-header px-4">
          <h1 className="page-title">Weekly Schedule</h1>
          <p className="page-subtitle">
            All times shown in your local time zone. Join us to find your flow and build strength.
          </p>
        </section>

        <section className="py-12 md:py-16 px-6 md:px-12">
          <div className="w-full">
            <div className="bg-card border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[120px]">Day</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead className="hidden md:table-cell">Instructor</TableHead>
                      <TableHead className="hidden lg:table-cell">Level</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {fullSchedule.length === 0 ? (
                       <TableRow>
                          <TableCell colSpan={5} className="text-center h-24">
                              Loading schedule...
                          </TableCell>
                       </TableRow>
                    ) : (
                      sortedDays.map(day => {
                        const classes = groupedSchedule[day];
                        // Sort classes within each day by start time
                        classes.sort((a, b) => {
                           const timeA = new Date();
                           const [hA, mA] = a.time.split(' — ')[0].split(':').map(Number);
                           timeA.setHours(hA, mA);
                           
                           const timeB = new Date();
                           const [hB, mB] = b.time.split(' — ')[0].split(':').map(Number);
                           timeB.setHours(hB, mB);

                           return timeA.getTime() - timeB.getTime();
                        });

                        return classes.map((item, index) => (
                           <TableRow key={item.id} className="hover:bg-muted/50">
                            {index === 0 && <TableCell className="font-semibold align-top" rowSpan={classes.length}>{day}</TableCell>}
                            <TableCell>{item.className}</TableCell>
                            <TableCell>{item.localTime}</TableCell>
                            <TableCell className="hidden md:table-cell">{item.instructorName}</TableCell>
                            <TableCell className="hidden lg:table-cell">{item.level}</TableCell>
                          </TableRow>
                        ))
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
