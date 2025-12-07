import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, Rocket } from 'lucide-react';
import { COMPANY_NAME, EMAIL, PHONE_PK, PHONE_UK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold font-heading mb-4 text-white">
              <Rocket className="w-6 h-6 text-accent" />
              <span>{COMPANY_NAME}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              We are a full-service digital marketing agency committed to helping businesses thrive online. Results-driven strategies for modern businesses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-heading">Quick Links</h3>
            <ul className="space-y-2">
              <li><NavLink to="/" className="text-gray-400 hover:text-white transition-colors">Home</NavLink></li>
              <li><NavLink to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</NavLink></li>
              <li><NavLink to="/services" className="text-gray-400 hover:text-white transition-colors">Services</NavLink></li>
              <li><NavLink to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</NavLink></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-heading">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">SEO Optimization</li>
              <li className="text-gray-400">PPC Advertising</li>
              <li className="text-gray-400">Social Media Marketing</li>
              <li className="text-gray-400">Web Design</li>
              <li className="text-gray-400">Content Marketing</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-heading">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span>PK: {PHONE_PK}</span>
                  <span>UK: {PHONE_UK}</span>
                </div>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>Global Service Provider</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;