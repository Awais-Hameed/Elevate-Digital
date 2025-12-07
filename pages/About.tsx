import React from 'react';
import { NavLink } from 'react-router-dom';
import { TEAM, COMPANY_NAME } from '../constants';
import Button from '../components/Button';
import { Shield, TrendingUp, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div>
      {/* Header */}
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold font-heading mb-4">About {COMPANY_NAME}</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We are a full-service digital marketing agency committed to helping businesses thrive online.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
               <h2 className="text-3xl font-bold font-heading text-dark mb-6">Our Mission</h2>
               <p className="text-gray-600 mb-6 leading-relaxed">
                 At {COMPANY_NAME}, we believe that every business deserves a chance to compete on the global stage. Our mission is to democratize digital marketing by providing accessible, high-quality, and results-driven strategies to businesses of all sizes.
               </p>
               <p className="text-gray-600 mb-6 leading-relaxed">
                 With years of experience and a team of certified experts, we deliver tailored strategies that generate measurable results. We don't just follow trends; we create them.
               </p>
               <NavLink to="/contact">
                 <Button>Contact Our Team</Button>
               </NavLink>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/id/6/400/300" alt="Team working" className="rounded-lg shadow-lg w-full h-full object-cover mt-8" />
              <img src="https://picsum.photos/id/3/400/300" alt="Digital analytics" className="rounded-lg shadow-lg w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-heading text-center text-dark mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading">Trust</h3>
              <p className="text-gray-600">We operate with transparency and integrity. You'll always know where your budget is going.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading">Innovation</h3>
              <p className="text-gray-600">The digital landscape changes daily. We stay ahead of the curve to keep you competitive.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading">Growth</h3>
              <p className="text-gray-600">Your growth is our success. We focus on KPIs that matter—revenue, leads, and sales.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-heading text-center text-dark mb-16">Meet The Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div key={member.id} className="text-center group">
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-[3/4] max-h-96 mx-auto w-full">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <p className="text-white font-semibold">Connect on LinkedIn</p>
                  </div>
                </div>
                <h3 className="text-xl font-bold font-heading">{member.name}</h3>
                <p className="text-gray-600 text-sm uppercase tracking-wide">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;