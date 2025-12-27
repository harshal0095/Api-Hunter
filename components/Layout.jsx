
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">Student</h1>
            </Link>
            <nav className="flex space-x-2">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${isActive('/') ? 'text-indigo-600 bg-indigo-50 shadow-sm' : 'text-gray-500 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
              >
                Student List
              </Link>
              <Link
                to="/add"
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${isActive('/add') ? 'text-indigo-600 bg-indigo-50 shadow-sm' : 'text-gray-500 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
              >
                Add Student
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm font-medium">
            &copy; {new Date().getFullYear()} Student MS. Elevating Academic Management.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
