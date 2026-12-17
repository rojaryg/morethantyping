export interface Lesson {
  id: string;
  stage: 1 | 2 | 3;
  title: string;
  newKeys: string[];
  drills: string[];
}
