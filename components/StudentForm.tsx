
import React, { useState, useEffect } from 'react';
import { Student } from '../types';
import { calculateTotal, calculateGrade } from '../utils/calculations';

interface StudentFormProps {
  onAdd: (student: Omit<Student, 'id' | 'total' | 'average' | 'grade'>) => void;
  editingStudent: Student | null;
  onUpdate: (student: Student) => void;
  onCancel: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ onAdd, editingStudent, onUpdate, onCancel }) => {
  const [formData, setFormData] = useState({
    serialNumber: '',
    name: '',
    subject: '',
    ca1: 0,
    ca2: 0,
    exam: 0
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        serialNumber: editingStudent.serialNumber,
        name: editingStudent.name,
        subject: editingStudent.subject,
        ca1: editingStudent.ca1,
        ca2: editingStudent.ca2,
        exam: editingStudent.exam
      });
    } else {
      setFormData({
        serialNumber: '',
        name: '',
        subject: '',
        ca1: 0,
        ca2: 0,
        exam: 0
      });
    }
  }, [editingStudent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      const total = calculateTotal(formData.ca1, formData.ca2, formData.exam);
      onUpdate({
        ...editingStudent,
        ...formData,
        total,
        average: total,
        grade: calculateGrade(total)
      });
    } else {
      onAdd(formData);
      setFormData({ serialNumber: '', name: '', subject: '', ca1: 0, ca2: 0, exam: 0 });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'name' || name === 'serialNumber' || name === 'subject') 
        ? value 
        : Math.min(Number(value), name === 'exam' ? 60 : 20)
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-bold text-slate-800 mb-6">
        {editingStudent ? 'Edit Student Record' : 'Add New Student'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Serial Number</label>
            <input
              required
              name="serialNumber"
              value={formData.serialNumber}
              onChange={handleChange}
              placeholder="e.g. 001"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
            <input
              required
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Mathematics"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input
            required
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Student Name"
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
          />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">CA1 (Max 20)</label>
            <input
              required
              type="number"
              name="ca1"
              max="20"
              min="0"
              step="0.5"
              value={formData.ca1}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">CA2 (Max 20)</label>
            <input
              required
              type="number"
              name="ca2"
              max="20"
              min="0"
              step="0.5"
              value={formData.ca2}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Exam (Max 60)</label>
            <input
              required
              type="number"
              name="exam"
              max="60"
              min="0"
              step="0.5"
              value={formData.exam}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
            />
          </div>
        </div>
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
          >
            {editingStudent ? 'Update Record' : 'Register Student'}
          </button>
          {editingStudent && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
