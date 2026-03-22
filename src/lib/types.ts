export type YogaClass = {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  level: "Beginner" | "Intermediate" | "All levels";
  imageId: string;
};

export type Instructor = {
  id: string;
  name: string;
  title: string;
  bio: string;
  specialties: string[];
  imageId: string;
};

export type ScheduleEntry = {
  id: string;
  day: string;
  classId: string;
  time: string; // "HH:mm — HH:mm"
  instructorId: string;
};
