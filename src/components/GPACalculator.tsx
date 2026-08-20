import { useState, useEffect, useMemo } from 'react';
import { semestersData, calculateGPA } from '../utils';
import type { Course, Grade } from '../types';
import CourseRow from './CourseRow';
import { RefreshCcw } from 'lucide-react';

export default function GPACalculator() {
  const [semester, setSemester] = useState<number>(1);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    // Load from local storage or default
    const saved = localStorage.getItem(`gpa_sem_${semester}`);
    if (saved) {
      setCourses(JSON.parse(saved));
    } else {
      setCourses(semestersData[semester] ? JSON.parse(JSON.stringify(semestersData[semester])) : []);
    }
  }, [semester]);

  const handleGradeChange = (index: number, grade: Grade) => {
    const newCourses = [...courses];
    newCourses[index].grade = grade;
    setCourses(newCourses);
    localStorage.setItem(`gpa_sem_${semester}`, JSON.stringify(newCourses));
  };

  const handleElectiveChange = (index: number, newCourse: Course) => {
    const newCourses = [...courses];
    newCourses[index] = newCourse;
    setCourses(newCourses);
    localStorage.setItem(`gpa_sem_${semester}`, JSON.stringify(newCourses));
  };

  const handleReset = () => {
    if (confirm(`Reset Semester ${semester} data?`)) {
      const defaultCourses = semestersData[semester] ? JSON.parse(JSON.stringify(semestersData[semester])) : [];
      setCourses(defaultCourses);
      localStorage.setItem(`gpa_sem_${semester}`, JSON.stringify(defaultCourses));
    }
  };

  const gpa = useMemo(() => calculateGPA(courses), [courses]);
  
  const stats = useMemo(() => {
    let activeCredits = 0;
    let earned = 0;
    let totalZeroCredits = 0;
    courses.forEach(c => {
      if (c.credits === 0) totalZeroCredits++;
      else if (c.grade) {
        activeCredits += c.credits;
        const gp = c.grade === 'O' ? 10 : c.grade === 'A+' ? 9 : c.grade === 'A' ? 8 : c.grade === 'B+' ? 7 : c.grade === 'B' ? 6 : c.grade === 'C' ? 5 : 0;
        earned += gp * c.credits;
      }
    });
    return { activeCredits, earned, totalZeroCredits };
  }, [courses]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--card)] p-4 rounded-2xl border border-[var(--border)] shadow-sm">
        <div className="flex items-center gap-3">
          <label className="font-semibold text-slate-700 dark:text-slate-300">Select Semester:</label>
          <select 
            value={semester} 
            onChange={(e) => setSemester(Number(e.target.value))}
            className="bg-[var(--background)] border border-[var(--border)] rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {[1,2,3,4,5,6,7,8].map(s => (
              <option key={s} value={s}>Semester {s}</option>
            ))}
          </select>
        </div>
        <button 
          onClick={handleReset}
          className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg transition-colors"
        >
          <RefreshCcw size={16} />
          Reset Semester
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
            <div className="p-4 border-b border-[var(--border)] bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-semibold">Semester {semester} Subjects</h3>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {courses.map((course, idx) => (
                <CourseRow 
                  key={idx} 
                  course={course} 
                  onChangeGrade={(g) => handleGradeChange(idx, g)}
                  onChangeElective={(newC) => handleElectiveChange(idx, newC)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="sticky top-24 bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm p-6 text-center space-y-4">
            <h3 className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-sm">Calculated GPA</h3>
            <div className="text-6xl font-black text-blue-600 dark:text-blue-400">
              {gpa.toFixed(2)}
            </div>
            
            <div className="pt-4 border-t border-[var(--border)] flex justify-between text-sm">
              <div className="text-slate-500">Credits Counted</div>
              <div className="font-semibold">{stats.activeCredits}</div>
            </div>
            <div className="flex justify-between text-sm">
              <div className="text-slate-500">Grade Points</div>
              <div className="font-semibold">{stats.earned}</div>
            </div>
            {stats.totalZeroCredits > 0 && (
              <div className="flex justify-between text-xs text-amber-600 dark:text-amber-400 mt-2 bg-amber-50 dark:bg-amber-900/20 p-2 rounded">
                <span>0-Credit Courses Excluded:</span>
                <span className="font-semibold">{stats.totalZeroCredits}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
