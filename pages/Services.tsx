import React from 'react';
import { NavLink } from 'react-router-dom';
import { SERVICES } from '../constants';
import Button from '../components/Button';
import { Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div>
      {/* Header */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold font-heading mb-4">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive digital marketing solutions designed to attract, engage, and convert.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 space-y-24">
          {SERVICES.map((service, index) => (
            <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
              <div className="lg:w-1/2">
                <div className="bg-gray-100 rounded-2xl p-4">
                  {/* Using a placeholder visual for the service */}
                   <img 
                    src={`https://picsum.photos/800/600?random=${index + 10}`} 
                    alt={service.title} 
                    className="w-full h-full object-cover rounded-xl shadow-lg"
                  />
                </div>
              </div>
              <div className="lg:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    {service.icon && <service.icon className="w-8 h-8 text-primary" />}
                  </div>
                  <h2 className="text-3xl font-bold font-heading text-dark">{service.title}</h2>
                </div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Simulated features list per service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {getServiceFeatures(service.id).map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700">
                      <Check className="w-4 h-4 text-accent" />
                      <span className="text-sm font-semibold">{feat}</span>
                    </div>
                  ))}
                </div>

                <NavLink to="/contact">
                  <Button variant="outline">Request Consultation</Button>
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      </section>
      
       {/* Process Section */}
       <section className="py-20 bg-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-heading text-dark mb-16">Our Process</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-0 -translate-y-1/2"></div>
            
            {[
              { num: '01', title: 'Analyze', desc: 'We audit your current presence and competitors.' },
              { num: '02', title: 'Strategize', desc: 'We build a roadmap tailored to your KPIs.' },
              { num: '03', title: 'Execute', desc: 'Our experts implement the campaigns.' },
              { num: '04', title: 'Optimize', desc: 'Continuous monitoring and improvement.' },
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md relative z-10 w-full md:w-64">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 border-4 border-white shadow">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper to simulate specific features for each service
const getServiceFeatures = (id: string) => {
  switch(id) {
    case 'seo': return ['Keyword Research', 'On-Page Optimization', 'Backlink Building', 'Technical Audit'];
    case 'ppc': return ['Ad Copywriting', 'Bid Management', 'Audience Targeting', 'Conversion Tracking'];
    case 'social': return ['Content Creation', 'Community Management', 'Influencer Outreach', 'Paid Social Ads'];
    case 'web-design': return ['Mobile Responsive', 'UX/UI Design', 'Speed Optimization', 'SEO-Friendly Structure'];
    case 'content': return ['Blog Writing', 'E-books & Whitepapers', 'Email Newsletters', 'Video Scripts'];
    default: return ['Custom Strategy', 'Monthly Reporting', 'Dedicated Manager', '24/7 Support'];
  }
};

export default Services;