import { useState, useEffect, useMemo } from 'react';
import { semestersData } from '../utils';
import type { Course, Grade } from '../types';
import CourseRow from './CourseRow';
import { RefreshCcw, ChevronDown, ChevronUp } from 'lucide-react';

export default function CGPACalculator() {
  const [currentSemester, setCurrentSemester] = useState<number>(8);
  const [allCourses, setAllCourses] = useState<Record<number, Course[]>>({});
  const [expandedSems, setExpandedSems] = useState<Record<number, boolean>>({ 1: true });

  useEffect(() => {
    const loadedData: Record<number, Course[]> = {};
    for (let i = 1; i <= 8; i++) {
      const saved = localStorage.getItem(`cgpa_sem_${i}`);
      if (saved) {
        loadedData[i] = JSON.parse(saved);
      } else {
        loadedData[i] = semestersData[i] ? JSON.parse(JSON.stringify(semestersData[i])) : [];
      }
    }
    setAllCourses(loadedData);
  }, []);

  const saveSem = (sem: number, data: Course[]) => {
    localStorage.setItem(`cgpa_sem_${sem}`, JSON.stringify(data));
  };

  const handleGradeChange = (sem: number, index: number, grade: Grade) => {
    const newCourses = { ...allCourses };
    newCourses[sem][index].grade = grade;
    setAllCourses(newCourses);
    saveSem(sem, newCourses[sem]);
  };

  const handleElectiveChange = (sem: number, index: number, newCourse: Course) => {
    const newCourses = { ...allCourses };
    newCourses[sem][index] = newCourse;
    setAllCourses(newCourses);
    saveSem(sem, newCourses[sem]);
  };

  const toggleSem = (sem: number) => {
    setExpandedSems(prev => ({ ...prev, [sem]: !prev[sem] }));
  };

  const handleResetAll = () => {
    if (confirm("Are you sure you want to reset all data for all semesters?")) {
      const resetData: Record<number, Course[]> = {};
      for (let i = 1; i <= 8; i++) {
        resetData[i] = semestersData[i] ? JSON.parse(JSON.stringify(semestersData[i])) : [];
        localStorage.removeItem(`cgpa_sem_${i}`);
      }
      setAllCourses(resetData);
    }
  };

  const stats = useMemo(() => {
    let totalCredits = 0;
    let totalEarned = 0;
    const semGpas: Record<number, number> = {};

    for (let i = 1; i <= currentSemester; i++) {
      const courses = allCourses[i] || [];
      let semCredits = 0;
      let semEarned = 0;
      
      courses.forEach(c => {
        if (c.credits > 0 && c.grade && c.grade !== '') {
          totalCredits += c.credits;
          semCredits += c.credits;
          const gp = c.grade === 'O' ? 10 : c.grade === 'A+' ? 9 : c.grade === 'A' ? 8 : c.grade === 'B+' ? 7 : c.grade === 'B' ? 6 : c.grade === 'C' ? 5 : 0;
          totalEarned += (gp * c.credits);
          semEarned += (gp * c.credits);
        }
      });
      semGpas[i] = semCredits > 0 ? semEarned / semCredits : 0;
    }

    const cgpa = totalCredits > 0 ? totalEarned / totalCredits : 0;
    return { cgpa, totalCredits, totalEarned, semGpas };
  }, [allCourses, currentSemester]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--card)] p-4 rounded-2xl border border-[var(--border)] shadow-sm">
        <div className="flex items-center gap-3">
          <label className="font-semibold text-slate-700 dark:text-slate-300">Current Semester:</label>
          <select 
            value={currentSemester} 
            onChange={(e) => setCurrentSemester(Number(e.target.value))}
            className="bg-[var(--background)] border border-[var(--border)] rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            {[1,2,3,4,5,6,7,8].map(s => (
              <option key={s} value={s}>Semester {s}</option>
            ))}
          </select>
        </div>
        <button 
          onClick={handleResetAll}
          className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg transition-colors"
        >
          <RefreshCcw size={16} />
          Reset All
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2 space-y-4">
          {[...Array(currentSemester)].map((_, idx) => {
            const sem = idx + 1;
            const courses = allCourses[sem] || [];
            const isExpanded = expandedSems[sem];
            const semGpa = stats.semGpas[sem];

            return (
              <div key={sem} className="bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
                <button 
                  onClick={() => toggleSem(sem)}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <h3 className="font-semibold text-lg">Semester {sem}</h3>
                    {semGpa > 0 && (
                      <span className="text-sm font-medium px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                        GPA: {semGpa.toFixed(2)}
                      </span>
                    )}
                  </div>
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                
                {isExpanded && (
                  <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                    {courses.map((course, cIdx) => (
                      <CourseRow 
                        key={cIdx} 
                        course={course} 
                        onChangeGrade={(g) => handleGradeChange(sem, cIdx, g)}
                        onChangeElective={(newC) => handleElectiveChange(sem, cIdx, newC)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-4 sticky top-24">
          <div className="bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm p-6 text-center space-y-4">
            <h3 className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-sm">Overall CGPA</h3>
            <div className="text-6xl font-black text-indigo-600 dark:text-indigo-400">
              {stats.cgpa.toFixed(2)}
            </div>
            
            <div className="pt-4 border-t border-[var(--border)] flex justify-between text-sm">
              <div className="text-slate-500">Total Credits</div>
              <div className="font-semibold">{stats.totalCredits}</div>
            </div>
            <div className="flex justify-between text-sm">
              <div className="text-slate-500">Total Grade Points</div>
              <div className="font-semibold">{stats.totalEarned}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
