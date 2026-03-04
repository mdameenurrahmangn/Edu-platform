import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import Button from '../components/ui/Button';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('All');

  // Extended mock data
  const allCourses = [
    { id: 1, title: 'Python for Data Science', instructor: 'Dr. Angela Yu', price: 85, rating: 4.9, reviews: 2100, duration: '40h', lessons: 85, category: 'Development', level: 'Beginner', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800' },
    { id: 2, title: 'Business Strategy 101', instructor: 'Mark Cuban', price: 120, rating: 4.8, reviews: 950, duration: '10h', lessons: 20, category: 'Business', level: 'Intermediate', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800' },
    { id: 3, title: 'Figma Mastery Course', instructor: 'Erik Kennedy', price: 55, rating: 4.7, reviews: 1800, duration: '12h', lessons: 32, category: 'Design', level: 'All Levels', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800' },
    // ... add more courses to populate grid
  ];

  const categories = ['All', 'Development', 'Design', 'Business', 'Marketing'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-slate-900 mb-4">Explore Courses</h1>
        <p className="text-slate-500">Choose from over 5,000 online video courses</p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-6 mb-12">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search for anything (React, UX Design, Marketing...)"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-xl whitespace-nowrap font-bold transition-all ${
                activeTab === cat 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {allCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;