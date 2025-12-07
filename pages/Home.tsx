import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../components/Button';
import { SERVICES, TESTIMONIALS } from '../constants';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-dark text-white py-24 lg:py-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/60/1920/1080" 
            alt="Office workspace" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark to-transparent opacity-90"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 leading-tight">
              Take Your Business to the <span className="text-accent">Next Level</span> with Tailored Digital Solutions
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Unlock growth through SEO, Social Media, PPC, and more with proven strategies designed to convert visitors into loyal customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <NavLink to="/contact">
                <Button variant="accent" className="w-full sm:w-auto text-lg px-8">
                  Free Consultation
                </Button>
              </NavLink>
              <NavLink to="/services">
                <Button variant="outline" className="w-full sm:w-auto text-lg px-8 text-white border-white hover:bg-white hover:text-dark">
                  Explore Services
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-heading text-dark mb-4">Our Core Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We provide comprehensive digital marketing solutions tailored to your unique business needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.slice(0, 4).map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300 border-b-4 border-transparent hover:border-accent group">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  {service.icon && <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />}
                </div>
                <h3 className="text-xl font-bold mb-3 font-heading text-dark">{service.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {service.description}
                </p>
                <NavLink to="/services" className="text-primary font-semibold flex items-center gap-1 hover:text-accent transition-colors">
                  Learn More <ArrowRight className="w-4 h-4" />
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://picsum.photos/id/452/800/600" 
                alt="Strategy Meeting" 
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold font-heading text-dark mb-6">Why Partner With Us?</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We don't just execute campaigns; we build partnerships. Our data-driven approach ensures that every dollar you spend contributes to your bottom line.
              </p>
              <div className="space-y-4">
                {[
                  "Certified Experts in SEO & PPC",
                  "Transparent Reporting & Analytics",
                  "Custom Strategies for Your Niche",
                  "24/7 Support & Monitoring"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <NavLink to="/about">
                <Button className="mt-8">Read More About Us</Button>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-heading text-center mb-12">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-gray-800 p-8 rounded-xl relative">
                <div className="text-accent text-6xl absolute top-4 left-4 font-serif opacity-20">"</div>
                <p className="text-gray-300 italic mb-6 relative z-10">{t.content}</p>
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <span className="text-sm text-gray-400">{t.company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-heading text-white mb-6">Ready to Grow Your Business?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
            Stop guessing and start growing. Contact us today for a free consultation and website audit.
          </p>
          <NavLink to="/contact">
            <Button variant="accent" className="text-lg px-8 py-4 shadow-lg">
              Get Your Free Quote
            </Button>
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Home;