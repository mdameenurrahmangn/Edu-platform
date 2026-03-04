import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, GraduationCap, Search } from 'lucide-react';
import Button from './ui/Button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Dashboard', path: '/dashboard' },
  ];

  const activeClass = "text-indigo-600 font-bold border-b-2 border-indigo-600 pb-1";
  const inactiveClass = "text-slate-600 font-medium hover:text-indigo-600 transition-colors";

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <GraduationCap size={28} />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">Edu<span className="text-indigo-600">Flow</span></span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path} 
                className={({ isActive }) => isActive ? activeClass : inactiveClass}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="h-6 w-[1px] bg-slate-200"></div>
            <Button variant="ghost" className="px-4"><Search size={20}/></Button>
            <Button variant="primary">Join for Free</Button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-4 shadow-xl">
          {links.map((link) => (
            <NavLink 
              key={link.path} 
              to={link.path} 
              onClick={() => setIsMenuOpen(false)}
              className="block py-2 text-lg font-semibold text-slate-700"
            >
              {link.name}
            </NavLink>
          ))}
          <Button className="w-full">Sign Up</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;