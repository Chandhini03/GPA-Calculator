import type { Course, Grade } from '../types';
import { getElectives } from '../utils';

interface CourseRowProps {
  course: Course;
  onChangeGrade: (grade: Grade) => void;
  onChangeElective?: (newCourse: Course) => void;
}

export default function CourseRow({ course, onChangeGrade, onChangeElective }: CourseRowProps) {
  const electivesList = getElectives();
  
  const isElective = course.category === 'PEC' || course.category === 'OEC' || course.category === 'ETC';
  
  const getElectiveOptions = () => {
    if (course.category === 'PEC') return electivesList["Professional Elective Courses"];
    if (course.category === 'ETC') return electivesList["Emerging Technology Courses"];
    if (course.category === 'OEC') return electivesList["Open Elective Courses"];
    return [];
  };

  const options = isElective ? getElectiveOptions() : [];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border-b border-[var(--border)] hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
            {course.code}
          </span>
          <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
            {course.category}
          </span>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
            {course.credits} Cr
          </span>
        </div>
        
        {isElective ? (
          <select 
            className="w-full mt-2 text-sm sm:text-base font-medium bg-transparent border-b border-slate-300 dark:border-slate-600 focus:border-blue-500 focus:ring-0 pb-1 text-slate-900 dark:text-white"
            value={course.name.includes("Elective") || course.name.includes("Technology Course") ? "" : course.name}
            onChange={(e) => {
              const selectedOpt = options.find(o => o.name === e.target.value);
              if (selectedOpt && onChangeElective) {
                onChangeElective({
                  ...course,
                  code: selectedOpt.code,
                  name: selectedOpt.name,
                  credits: ('credits' in selectedOpt ? (selectedOpt as any).credits : course.credits) // Use specific credit if exists, else keep default
                });
              }
            }}
          >
            <option value="" disabled>Select {course.category} Course</option>
            {options.map((opt) => (
              <option key={opt.code} value={opt.name}>
                {opt.code} - {opt.name}
              </option>
            ))}
          </select>
        ) : (
          <div className="font-medium text-slate-900 dark:text-slate-100 mt-1">
            {course.name}
          </div>
        )}
      </div>

      <div className="w-full sm:w-32 shrink-0">
        <select
          className="w-full bg-white dark:bg-slate-900 border border-[var(--border)] rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
          value={course.grade || ''}
          onChange={(e) => onChangeGrade(e.target.value as Grade)}
        >
          <option value="" disabled>Grade</option>
          <option value="O">O (10)</option>
          <option value="A+">A+ (9)</option>
          <option value="A">A (8)</option>
          <option value="B+">B+ (7)</option>
          <option value="B">B (6)</option>
          <option value="C">C (5)</option>
          <option value="U">U (0)</option>
        </select>
      </div>
    </div>
  );
}
