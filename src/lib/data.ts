import type { YogaClass, Instructor, ScheduleEntry } from "@/lib/types";

export const yogaClasses: YogaClass[] = [
  {
    id: "vinyasa",
    name: "Vinyasa Flow",
    description: "Dynamic sequencing connecting breath and movement — build strength, flexibility, and mindfulness through flowing transitions.",
    duration: 45,
    level: "All levels",
    imageId: "vinyasa-flow",
  },
  {
    id: "hatha",
    name: "Hatha Basics",
    description: "Foundational alignment-focused class — perfect for beginners learning proper form and breathing techniques.",
    duration: 60,
    level: "Beginner",
    imageId: "hatha-basics",
  },
  {
    id: "yin",
    name: "Yin Restorative",
    description: "Slow, long holds for deep connective tissue release and nervous system restoration.",
    duration: 50,
    level: "All levels",
    imageId: "yin-restorative",
  },
  {
    id: "power",
    name: "Power Yoga",
    description: "Strength-building, athletic practice with challenging poses and dynamic flows.",
    duration: 45,
    level: "Intermediate",
    imageId: "power-yoga",
  },
  {
    id: "morning",
    name: "Morning Flow",
    description: "Gentle wake-up sequence to energize your body and mind for the day ahead.",
    duration: 30,
    level: "All levels",
    imageId: "morning-flow",
  },
  {
    id: "meditation",
    name: "Meditation & Breathwork",
    description: "Mindfulness practice with guided meditation and pranayama techniques.",
    duration: 30,
    level: "All levels",
    imageId: "meditation-breathwork",
  },
];

export const instructors: Instructor[] = [
  {
    id: "jackie",
    name: "Jackie Wairimu",
    title: "Founder • 500RYT • Anatomy coach",
    bio: "With over 15 years of teaching experience, Jackie founded Tranquil Yoga with the vision of creating an inclusive space where students of all levels can explore the transformative power of yoga. Her classes focus on precise alignment, intelligent sequencing, and cultivating mindful awareness. Jackie regularly continues her education in anatomy, biomechanics, and yoga therapy to better serve her students.",
    specialties: ["E-RYT 500", "Yoga Therapy", "Anatomy"],
    imageId: "instructor-jackie",
  },
  {
    id: "veronica",
    name: "Veronica",
    title: "Vinyasa, Mobility & Sport Yoga",
    bio: "Veronica brings a dynamic athletic background to her teaching, having worked as a personal trainer before discovering yoga. Her classes are known for their creative sequencing and focus on functional movement. She specializes in helping athletes improve performance and prevent injury through yoga. Veronica's classes challenge students to explore their edge while maintaining mindfulness and proper alignment.",
    specialties: ["RYT 300", "Sports Yoga", "Mobility"],
    imageId: "instructor-veronica",
  },
  {
    id: "stella",
    name: "Stella",
    title: "Restorative & Trauma-informed yoga",
    bio: "Stella brings a compassionate and nurturing approach to her teaching, with specialized training in trauma-informed yoga and restorative practices. Her background in psychology informs her understanding of the mind-body connection. She creates safe, inclusive spaces where students can explore yoga at their own pace. Stella's classes emphasize self-compassion, nervous system regulation, and the healing potential of gentle movement and breathwork.",
    specialties: ["RYT 500", "Trauma-Informed", "Restorative"],
    imageId: "instructor-stella",
  },
];

export const schedule: ScheduleEntry[] = [
    { id: "mon1", day: 'Monday', classId: 'morning', time: '06:30 — 07:00', instructorId: 'jackie' },
    { id: "mon2", day: 'Monday', classId: 'vinyasa', time: '07:00 — 07:45', instructorId: 'veronica' },
    { id: "mon3", day: 'Monday', classId: 'yin', time: '19:30 — 20:20', instructorId: 'stella' },
    { id: "tue1", day: 'Tuesday', classId: 'meditation', time: '07:00 — 07:30', instructorId: 'stella' },
    { id: "tue2", day: 'Tuesday', classId: 'hatha', time: '17:30 — 18:30', instructorId: 'jackie' },
    { id: "wed1", day: 'Wednesday', classId: 'power', time: '06:15 — 07:00', instructorId: 'veronica' },
    { id: "wed2", day: 'Wednesday', classId: 'vinyasa', time: '18:00 — 18:45', instructorId: 'stella' },
    { id: "thu1", day: 'Thursday', classId: 'morning', time: '06:30 — 07:00', instructorId: 'veronica' },
    { id: "thu2", day: 'Thursday', classId: 'hatha', time: '17:30 — 18:30', instructorId: 'jackie' },
    { id: "fri1", day: 'Friday', classId: 'power', time: '06:15 — 07:00', instructorId: 'veronica' },
    { id: "fri2", day: 'Friday', classId: 'yin', time: '20:00 — 20:50', instructorId: 'stella' },
    { id: "sat1", day: 'Saturday', classId: 'morning', time: '09:00 — 09:30', instructorId: 'jackie' },
    { id: "sat2", day: 'Saturday', classId: 'vinyasa', time: '10:00 — 10:45', instructorId: 'veronica' },
    { id: "sat3", day: 'Saturday', classId: 'hatha', time: '12:00 — 13:00', instructorId: 'stella' },
    { id: "sat4", day: 'Saturday', classId: 'power', time: '16:00 — 16:45', instructorId: 'veronica' },
    { id: "sun1", day: 'Sunday', classId: 'meditation', time: '09:00 — 09:30', instructorId: 'stella' },
    { id: "sun2", day: 'Sunday', classId: 'yin', time: '17:00 — 17:50', instructorId: 'stella' },
    { id: "sun3", day: 'Sunday', classId: 'vinyasa', time: '18:00 — 18:45', instructorId: 'jackie' },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/schedule", label: "Schedule" },
  { href: "/instructors", label: "Teachers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
