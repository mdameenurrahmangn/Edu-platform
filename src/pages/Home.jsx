import React from 'react';
import { Play, Users, Award, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import CourseCard from '../components/CourseCard';

const Home = () => {
  const featuredCourses = [
    { id: 1, title: 'Mastering React & Next.js', instructor: 'Sarah Drasner', price: 120, rating: 4.9, reviews: 850, duration: '22h', lessons: 45, category: 'Development', level: 'Intermediate', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800' },
    { id: 2, title: 'UI/UX Design Fundamentals', instructor: 'Gary Simon', price: 49, rating: 4.8, reviews: 1200, duration: '15h', lessons: 30, category: 'Design', level: 'Beginner', image: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?w=800' },
    { id: 3, title: 'Digital Marketing Pro', instructor: 'Neil Patel', price: 79, rating: 4.7, reviews: 430, duration: '18h', lessons: 55, category: 'Business', level: 'All Levels', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative bg-slate-50 py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold mb-6">
              🚀 Discover Your Potential
            </span>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight mb-6">
              Learn from the <span className="text-indigo-600">World's Best</span> Instructors.
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg">
              Unlock your career with 5,000+ courses in tech, design, business, and more. Join 2 million+ students today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" className="text-lg px-8 py-4">Get Started Now</Button>
              <Button variant="outline" className="text-lg px-8 py-4">
                <Play size={20} fill="currentColor" /> Watch Demo
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800" 
              className="rounded-3xl shadow-2xl relative z-10"
              alt="Students learning" 
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl"><CheckCircle /></div>
                <div>
                  <p className="font-bold text-slate-900">Verified Certificates</p>
                  <p className="text-sm text-slate-500">Boost your LinkedIn profile</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Why Learn With EduFlow?</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Users size={32} />, title: "Expert Community", desc: "Interact with 2,000+ industry mentors and fellow students." },
            { icon: <Award size={32} />, title: "Global Recognition", desc: "Our certificates are accepted by top Fortune 500 companies." },
            { icon: <Play size={32} />, title: "Lifetime Access", desc: "Learn at your own pace with unlimited access to course materials." }
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-100 text-center hover:border-indigo-200 transition-colors">
              <div className="inline-block p-4 rounded-2xl bg-indigo-50 text-indigo-600 mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Courses</h2>
              <p className="text-slate-500">Hand-picked selections to start your journey</p>
            </div>
            <Button variant="outline">View All Courses</Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;