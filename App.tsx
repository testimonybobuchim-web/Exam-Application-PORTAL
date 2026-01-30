
import React, { useState, useMemo } from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import AIAnalysis from './components/AIAnalysis';
import { Student } from './types';
import { calculateTotal, calculateGrade } from './utils/calculations';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const handleAddStudent = (newStudent: Omit<Student, 'id' | 'total' | 'average' | 'grade'>) => {
    const total = calculateTotal(newStudent.ca1, newStudent.ca2, newStudent.exam);
    const student: Student = {
      ...newStudent,
      id: crypto.randomUUID(),
      total,
      average: total,
      grade: calculateGrade(total)
    };
    setStudents(prev => [...prev, student]);
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    setEditingStudent(null);
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Are you sure you want to remove this student record?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const stats = useMemo(() => {
    if (students.length === 0) return { avg: 0, high: 0, count: 0 };
    const totals = students.map(s => s.total);
    return {
      avg: totals.reduce((a, b) => a + b, 0) / students.length,
      high: Math.max(...totals),
      count: students.length
    };
  }, [students]);

  return (
    <div className="min-h-screen pb-12">
      {/* Navbar */}
      <nav className="bg-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-white p-1.5 rounded-lg shadow-sm">
                <svg className="w-6 h-6 text-indigo-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2 .712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">EduGrade Pro</span>
            </div>
            <div className="text-sm font-medium bg-indigo-800/50 px-3 py-1.5 rounded-full border border-indigo-400/30">
              Exam Portal Console
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500 mb-1">Total Records</p>
            <p className="text-3xl font-bold text-slate-900">{stats.count}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500 mb-1">Class Average</p>
            <p className="text-3xl font-bold text-indigo-600">{stats.avg.toFixed(1)}%</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500 mb-1">Highest Score</p>
            <p className="text-3xl font-bold text-emerald-600">{stats.high}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Side Panel: Form */}
          <div className="lg:col-span-4 sticky top-8 self-start">
            <StudentForm 
              onAdd={handleAddStudent} 
              editingStudent={editingStudent}
              onUpdate={handleUpdateStudent}
              onCancel={() => setEditingStudent(null)}
            />
            <div className="mt-6 bg-slate-800 text-slate-200 rounded-xl p-5 shadow-sm">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" /></svg>
                Grading Rules
              </h4>
              <ul className="text-xs space-y-2 opacity-90">
                <li className="flex justify-between"><span>Continuous Assessment 1:</span> <span className="font-mono text-indigo-300">Max 20</span></li>
                <li className="flex justify-between"><span>Continuous Assessment 2:</span> <span className="font-mono text-indigo-300">Max 20</span></li>
                <li className="flex justify-between"><span>Final Examination:</span> <span className="font-mono text-indigo-300">Max 60</span></li>
                <li className="border-t border-slate-700 pt-2 flex justify-between font-semibold"><span>Total Possible:</span> <span>100%</span></li>
              </ul>
              <div className="mt-4 grid grid-cols-3 gap-1 text-[10px] text-center">
                <div className="bg-emerald-900/50 text-emerald-400 p-1 rounded">A: 70+</div>
                <div className="bg-blue-900/50 text-blue-400 p-1 rounded">B: 60+</div>
                <div className="bg-indigo-900/50 text-indigo-400 p-1 rounded">C: 50+</div>
              </div>
            </div>
          </div>

          {/* Main Area: Table & Analysis */}
          <div className="lg:col-span-8">
            <StudentTable 
              students={students} 
              onEdit={setEditingStudent}
              onDelete={handleDeleteStudent}
            />
            
            <AIAnalysis students={students} />
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between text-slate-400 text-sm gap-4">
        <p>© 2024 EduGrade Pro Analytics System. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
