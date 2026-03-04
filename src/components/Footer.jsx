import { GraduationCap, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <GraduationCap size={32} />
            <span className="text-2xl font-bold">EduFlow</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Empowering students worldwide with high-quality, accessible education from industry leaders.
          </p>
          <div className="flex gap-4">
            <Facebook size={20} className="hover:text-indigo-400 cursor-pointer" />
            <Twitter size={20} className="hover:text-indigo-400 cursor-pointer" />
            <Instagram size={20} className="hover:text-indigo-400 cursor-pointer" />
            <Linkedin size={20} className="hover:text-indigo-400 cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">All Courses</li>
            <li className="hover:text-indigo-400 cursor-pointer">Learning Paths</li>
            <li className="hover:text-indigo-400 cursor-pointer">Certifications</li>
            <li className="hover:text-indigo-400 cursor-pointer">Scholarships</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">About Us</li>
            <li className="hover:text-indigo-400 cursor-pointer">Careers</li>
            <li className="hover:text-indigo-400 cursor-pointer">Become an Instructor</li>
            <li className="hover:text-indigo-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Subscribe</h4>
          <p className="text-sm mb-4">Get the latest course updates.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-slate-800 border-none rounded-lg px-4 py-2 w-full text-sm focus:ring-2 focus:ring-indigo-500" 
            />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              Go
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 flex flex-col md:flex-row justify-between text-xs text-slate-500">
        <p>© 2024 EduFlow Online Education Platform. Built for excellence.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookie Policy</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;