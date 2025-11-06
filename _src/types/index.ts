export interface Course {
  id: string;
  name: string;
  duration: '6-month' | '6-week';
  fee: number;
  purpose: string;
  content: string[];
}

export type RootStackParamList = {
  Home: undefined;
  Courses: { duration?: '6-month' | '6-week' };
  CourseDetail: { courseName: string };
  Calculator: undefined;
  Quote: undefined;
  About: undefined;
};