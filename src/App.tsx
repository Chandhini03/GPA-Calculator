import { useState, useEffect } from 'react';
import { Calculator, Award, Moon, Sun, ArrowLeft } from 'lucide-react';
import GPACalculator from './components/GPACalculator';
import CGPACalculator from './components/CGPACalculator';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function App() {
  const [view, setView] = useState<'home' | 'gpa' | 'cgpa'>('home');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {view !== 'home' && (
              <button onClick={() => setView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                <ArrowLeft size={20} />
              </button>
            )}
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xl tracking-tight">
              <Calculator size={24} />
              <span className="hidden sm:inline">AU R2023 Calculator</span>
              <span className="sm:hidden">AU Calc</span>
            </div>
          </div>
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {view === 'home' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-4 py-8">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Anna University <span className="text-blue-600 dark:text-blue-500">GPA & CGPA</span> Calculator
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                B.E. Computer Science and Engineering <br className="sm:hidden" />
                <span className="font-semibold text-slate-800 dark:text-slate-300">Regulation 2023 (Revised 2024)</span>
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <button 
                onClick={() => setView('gpa')}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 text-left transition-all hover:shadow-xl hover:border-blue-500/50 hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 transition-transform group-hover:scale-110 group-hover:opacity-20 text-blue-600 dark:text-blue-400">
                  <Calculator size={100} />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                    <Calculator size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">Calculate GPA</h2>
                  <p className="text-slate-600 dark:text-slate-400">
                    Calculate your Grade Point Average for a specific semester. Credits are automatically loaded from R2023 curriculum.
                  </p>
                </div>
              </button>

              <button 
                onClick={() => setView('cgpa')}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 text-left transition-all hover:shadow-xl hover:border-indigo-500/50 hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 transition-transform group-hover:scale-110 group-hover:opacity-20 text-indigo-600 dark:text-indigo-400">
                  <Award size={100} />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 mb-4">
                    <Award size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">Calculate CGPA</h2>
                  <p className="text-slate-600 dark:text-slate-400">
                    Calculate your Cumulative Grade Point Average across multiple semesters. Progress is automatically saved.
                  </p>
                </div>
              </button>
            </div>
          </div>
        )}

        {view === 'gpa' && <GPACalculator />}
        {view === 'cgpa' && <CGPACalculator />}
      </main>
    </div>
  );
}

export default App;
