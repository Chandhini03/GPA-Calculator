import sem1 from './data/semester1.json';
import sem2 from './data/semester2.json';
import sem3 from './data/semester3.json';
import sem4 from './data/semester4.json';
import sem5 from './data/semester5.json';
import sem6 from './data/semester6.json';
import sem7 from './data/semester7.json';
import sem8 from './data/semester8.json';
import electivesData from './data/electives.json';
import type { Course } from './types';

export const semestersData: Record<number, Course[]> = {
  1: sem1,
  2: sem2,
  3: sem3,
  4: sem4,
  5: sem5,
  6: sem6,
  7: sem7,
  8: sem8
};

export const getElectives = () => electivesData;

export const calculateGPA = (courses: Course[]) => {
  let totalCredits = 0;
  let earnedPoints = 0;

  courses.forEach(course => {
    // Exclude 0-credit courses like NCC/NSS/NSO/YRC from GPA calculations entirely
    if (course.credits === 0) return;
    
    // Only calculate if a grade is selected
    if (course.grade && course.grade !== '') {
      totalCredits += course.credits;
      
      const gradePoint = course.grade === 'O' ? 10 :
                         course.grade === 'A+' ? 9 :
                         course.grade === 'A' ? 8 :
                         course.grade === 'B+' ? 7 :
                         course.grade === 'B' ? 6 :
                         course.grade === 'C' ? 5 : 0; // U or SA etc.
      
      earnedPoints += (course.credits * gradePoint);
    }
  });

  return totalCredits > 0 ? earnedPoints / totalCredits : 0;
};
