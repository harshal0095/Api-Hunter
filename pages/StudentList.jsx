
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../api/axios.js';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const data = await studentService.getAll();
      setStudents(data);
    } catch (err) {
      setError('Connection to server failed. Please ensure json-server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    if (confirm('Permanently remove this student record?')) {
      try {
        await studentService.delete(id);
        setStudents(prev => prev.filter(s => s.id !== id));
      } catch (err) {
        alert('Action failed. Please try again.');
      }
    }
  };

  return (
    <div className="fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Student List</h2>
          <p className="text-gray-500 text-lg font-medium">Overview of your academic roster and records.</p>
        </div>
        <Link
          to="/add"
          className="inline-flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all transform hover:-translate-y-1 active:scale-95"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          Add New Profile
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 p-6 rounded-2xl mb-8 slide-up">
          <div className="flex items-center gap-4">
            <div className="bg-red-100 p-2 rounded-lg text-red-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-red-700 font-semibold">{error}</p>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : students.length > 0 ? (
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden slide-up">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr className="text-gray-400 text-xs font-black uppercase tracking-widest">
                  <th className="px-8 py-5">Record ID</th>
                  <th className="px-8 py-5">Full Name</th>
                  <th className="px-8 py-5 text-center">Class</th>
                  <th className="px-8 py-5 text-center">Roll</th>
                  <th className="px-8 py-5 text-center">Age</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {students.map((student, idx) => (
                  <tr
                    key={student.id}
                    className="hover:bg-indigo-50/20 transition-all group"
                    style={{ animation: `fadeIn 0.4s ease-out forwards ${idx * 0.05}s` }}
                  >
                    <td className="px-8 py-5 text-xs font-bold text-gray-300 tracking-tighter">#{student.id}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                          {student.name.charAt(0)}
                        </div>
                        <span className="text-sm font-bold text-gray-800">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold">
                        {student.class}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-sm text-center font-medium text-gray-600">{student.rollNumber}</td>
                    <td className="px-8 py-5 text-sm text-center font-medium text-gray-600">{student.age}</td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Link
                          to={`/edit/${student.id}`}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        <button
                          onClick={() => deleteStudent(student.id)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-sm"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-gray-100 flex flex-col items-center slide-up">
          <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">The Student List is Empty</h3>
          <p className="text-gray-400 max-w-xs mx-auto mb-8 font-medium">Your academy hasn't enrolled any students yet. Start by creating a profile.</p>
          <Link
            to="/add"
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-bold shadow-lg shadow-indigo-100"
          >
            Create First Profile
          </Link>
        </div>
      )}
    </div>
  );
};

export default StudentList;
