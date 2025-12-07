import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';
import { NAV_LINKS, COMPANY_NAME } from '../constants';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const getLinkClass = ({ isActive }: { isActive: boolean }) => 
    `block py-2 px-4 text-sm font-semibold transition-colors ${
      isActive ? 'text-accent' : 'text-gray-600 hover:text-primary'
    }`;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 text-2xl font-bold text-primary font-heading">
            <Rocket className="w-8 h-8 text-accent" />
            <span>{COMPANY_NAME}</span>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {NAV_LINKS.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={getLinkClass}
              >
                {link.name}
              </NavLink>
            ))}
            <NavLink to="/contact">
              <Button variant="accent" className="py-2 px-4 text-sm">
                Get a Quote
              </Button>
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-600 focus:outline-none">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className={getLinkClass}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 px-4">
               <NavLink to="/contact" onClick={() => setIsOpen(false)}>
                <Button variant="accent" className="w-full justify-center">
                  Get a Quote
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;