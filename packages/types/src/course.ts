export interface Lesson {
  _id: string;
  title: string;
  description?: string;
  duration?: string;
  videoUrl?: string;
}

export interface Section {
  _id: string;
  sectionName: string;
  lesson: Lesson[];
}

export interface CourseInstructor {
  firstName?: string;
  lastName?: string;
}

export interface Course {
  _id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  price?: number | string;
  courseContent?: Section[];
  whatYouWillLearn?: string[];
  status?: "approved" | "pending" | "rejected" | "draft";
  instructor?: CourseInstructor;
  enrolledCount?: number;
  rating?: number | string;
  duration?: string;
}

export interface CourseDetail extends Course {
  discountedPrice?: number;
  totalLectures?: number;
  totalDuration?: string;
  averageRating?: number;
  enrolledStudents?: number;
}
