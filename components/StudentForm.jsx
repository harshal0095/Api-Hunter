
import React, { useState, useEffect } from 'react';

const StudentForm = ({ initialData, onSubmit, isLoading, title }) => {
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    rollNumber: '',
    age: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.class.trim()) newErrors.class = 'Class/Grade is required';
    if (!formData.rollNumber.trim()) newErrors.rollNumber = 'Roll number is required';
    if (!formData.age || isNaN(formData.age) || parseInt(formData.age) <= 0) {
      newErrors.age = 'Provide a valid age';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl shadow-indigo-100/50 border border-gray-100 p-8 scale-in">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">{title}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Student Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-5 py-3 bg-gray-50 border rounded-xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all ${
              errors.name ? 'border-red-300 ring-4 ring-red-500/10' : 'border-gray-200 focus:border-indigo-500'
            }`}
            placeholder="Johnathan Doe"
          />
          {errors.name && <p className="mt-2 text-xs font-medium text-red-500">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Grade / Class</label>
            <input
              type="text"
              name="class"
              value={formData.class}
              onChange={handleChange}
              className={`w-full px-5 py-3 bg-gray-50 border rounded-xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all ${
                errors.class ? 'border-red-300 ring-4 ring-red-500/10' : 'border-gray-200 focus:border-indigo-500'
              }`}
              placeholder="e.g. 10th"
            />
            {errors.class && <p className="mt-2 text-xs font-medium text-red-500">{errors.class}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Roll Number</label>
            <input
              type="text"
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
              className={`w-full px-5 py-3 bg-gray-50 border rounded-xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all ${
                errors.rollNumber ? 'border-red-300 ring-4 ring-red-500/10' : 'border-gray-200 focus:border-indigo-500'
              }`}
              placeholder="A-101"
            />
            {errors.rollNumber && <p className="mt-2 text-xs font-medium text-red-500">{errors.rollNumber}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className={`w-full px-5 py-3 bg-gray-50 border rounded-xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all ${
              errors.age ? 'border-red-300 ring-4 ring-red-500/10' : 'border-gray-200 focus:border-indigo-500'
            }`}
            placeholder="16"
          />
          {errors.age && <p className="mt-2 text-xs font-medium text-red-500">{errors.age}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-4"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : 'Complete Submission'}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
