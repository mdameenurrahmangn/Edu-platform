import { Star, Clock, BookOpen, User } from 'lucide-react';
import Badge from './ui/Badge';

const CourseCard = ({ course }) => {
  const fallbackURL = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop";
   console.log("Course Data for:", course.title, "Image URL:", course.image);

  return (

    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img 
          src={course.image || fallbackImage} 
          alt={course.title} 
          // loading="lazy" helps browser prioritization
          loading="lazy" 
          // decoding="async" prevents the UI thread from being blocked
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            console.log("Image failed, switching to fallback");
            e.target.src = fallbackURL;
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 text-amber-500 mb-2">
          <Star size={16} fill="currentColor" />
          <span className="text-sm font-bold text-slate-700">{course.rating}</span>
          <span className="text-xs text-slate-400 font-normal">({course.reviews} reviews)</span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
          {course.title}
        </h3>

        <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
          <User size={14} />
          <span>{course.instructor}</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
          <span className="flex items-center gap-1"><BookOpen size={14} /> {course.lessons} Lessons</span>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-2xl font-black text-slate-900">₹{course.price}</span>
          <button className="text-indigo-600 font-bold hover:underline text-sm">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;