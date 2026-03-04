import React from 'react';
import { Book, Clock, TrendingUp, ChevronRight } from 'lucide-react';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const stats = [
    { label: "Courses Enrolled", value: "12", icon: <Book />, color: "bg-blue-500" },
    { label: "Hours Learned", value: "128h", icon: <Clock />, color: "bg-indigo-500" },
    { label: "Completed", value: "8", icon: <TrendingUp />, color: "bg-emerald-500" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Welcome Header */}
      <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white mb-12 relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Welcome back, Alex! 👋</h1>
          <p className="text-slate-400 mb-8">You've completed 75% of your weekly goal. Keep going and reach your peak performance.</p>
          <Button variant="primary">Resume Learning</Button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-6 shadow-sm">
            <div className={`${stat.color} text-white p-4 rounded-2xl shadow-lg`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Learning Progress List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Current Progress</h2>
          {[
            { title: "Advanced React Patterns", progress: 65, color: "bg-indigo-600" },
            { title: "Python for Everyone", progress: 30, color: "bg-blue-500" },
            { title: "UI Design Systems", progress: 90, color: "bg-emerald-500" }
          ].map((course, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800">{course.title}</h3>
                <span className="text-sm font-bold text-indigo-600">{course.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className={`${course.color} h-full transition-all duration-1000`} 
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar/Call to action */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Recommended</h2>
          <div className="bg-indigo-600 rounded-3xl p-8 text-white text-center">
            <h3 className="text-xl font-bold mb-2">Upgrade to Pro</h3>
            <p className="text-indigo-100 text-sm mb-6">Get unlimited access to all courses and private mentor chat.</p>
            <Button className="text-black text-indigo-600 hover:bg-indigo-50 w-full">Go Premium</Button>
          </div>
          <div className="p-6 rounded-2xl border border-dashed border-slate-300">
            <h4 className="font-bold text-slate-800 mb-2">Upcoming Webinar</h4>
            <p className="text-sm text-slate-500 mb-4">Tomorrow at 10:00 AM</p>
            <button className="text-indigo-600 font-bold flex items-center gap-1 text-sm">
              Save my spot <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;