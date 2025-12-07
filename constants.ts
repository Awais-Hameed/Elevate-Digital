import { BarChart, Globe, Megaphone, PenTool, Search, Smartphone } from 'lucide-react';
import { Service, TeamMember, Testimonial } from './types';

export const COMPANY_NAME = "Elevate Digital";
export const PHONE_PK = "+923051115093";
export const PHONE_UK = "+44 7852 555119";
export const EMAIL = "awaisseo093@gmail.com";

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Boost your search engine rankings with strategic SEO. We optimize your on-page and off-page elements to drive organic traffic.',
    icon: Search
  },
  {
    id: 'ppc',
    title: 'PPC Campaigns',
    description: 'Instant visibility and results with targeted PPC ads. We manage Google Ads and social media ad spends for maximum ROI.',
    icon: BarChart
  },
  {
    id: 'social',
    title: 'Social Media Marketing',
    description: 'Enhance your brand presence on all major social platforms including Facebook, Instagram, LinkedIn, and Twitter.',
    icon: Megaphone
  },
  {
    id: 'web-design',
    title: 'Web Design & Development',
    description: 'Custom websites that convert visitors into clients. Responsive, fast, and visually appealing designs.',
    icon: Globe
  },
  {
    id: 'content',
    title: 'Content Marketing',
    description: 'We create valuable content that drives traffic and nurtures leads, positioning your brand as an industry thought leader.',
    icon: PenTool
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Awais SEO',
    role: 'Founder & Lead Strategist',
    imageUrl: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    role: 'Creative Director',
    imageUrl: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: '3',
    name: 'David Chen',
    role: 'Technical SEO Lead',
    imageUrl: 'https://picsum.photos/200/200?random=3'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'John Doe',
    company: 'Tech Innovations',
    content: 'Elevate Digital transformed our online presence. Our organic traffic increased by 200% in just 6 months.'
  },
  {
    id: '2',
    name: 'Jane Smith',
    company: 'Retail Solutions',
    content: 'The PPC campaign management is top-notch. We saw an immediate ROI and a significant drop in cost-per-acquisition.'
  }
];