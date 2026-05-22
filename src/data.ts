import { Service, Testimonial, PortfolioItem } from './types';
import { PenTool, Megaphone, Video, Camera, MousePointerClick, Printer, Share2, Layers, Briefcase, Zap, Star } from 'lucide-react';
import React from 'react';

// Using React.createElement for icons to easily map them via a function if needed in components,
// though string mapping is cleaner. 

export const services: Service[] = [
  {
    id: 'social-media',
    title: 'Social Media Management',
    description: 'Engage your audience and build a loyal community with strategic content and scheduling.',
    icon: 'Share2'
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Stunning visual assets tailored for digital and print to make your brand stand out.',
    icon: 'PenTool'
  },
  {
    id: 'branding',
    title: 'Branding',
    description: 'Complete brand identity design including logos, typography, and brand guidelines.',
    icon: 'Layers'
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description: 'High-quality copywriting, blogs, and creative content that tells your brand story.',
    icon: 'PenTool' // Using generic tool string
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Professional video post-production for commercials, reels, and digital campaigns.',
    icon: 'Video'
  },
  {
    id: 'photography',
    title: 'Photography',
    description: 'High-resolution product, corporate, and event photography.',
    icon: 'Camera'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-driven marketing strategies to increase your ROI and online visibility.',
    icon: 'Briefcase'
  },
  {
    id: 'advertising',
    title: 'Facebook & IG Advertising',
    description: 'Targeted ad campaigns that generate leads and convert viewers into customers.',
    icon: 'Megaphone'
  },
  {
    id: 'web-design',
    title: 'Website Design',
    description: 'Modern, responsive, and SEO-optimized websites built for performance.',
    icon: 'MousePointerClick'
  },
  {
    id: 'printing',
    title: 'Printing Services',
    description: 'Premium print solutions for business cards, banners, and promotional materials.',
    icon: 'Printer'
  },
  {
    id: 'promo-campaigns',
    title: 'Promotional Campaigns',
    description: 'End-to-end campaign execution to launch products or drive seasonal sales.',
    icon: 'Zap'
  },
];

export const portfolio: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'TechCorp Rebranding',
    category: 'Branding',
    imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    title: 'Summer Fashion Campaign',
    category: 'Photography',
    imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3',
    title: 'Local Eatery Social Media',
    category: 'Social Media',
    imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p4',
    title: 'FinTech App UI',
    category: 'Web Design',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p5',
    title: 'Corporate Event Video',
    category: 'Videography',
    imageUrl: 'https://images.unsplash.com/photo-1516280440502-a42e5d5970c7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p6',
    title: 'Artisan Coffee Ads',
    category: 'Advertising',
    imageUrl: 'https://images.unsplash.com/photo-1498805983167-a523078d762c?auto=format&fit=crop&q=80&w=800'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'Marketing Director',
    company: 'Nexus Tech',
    content: 'WPP Media completely transformed our online presence. The attention to detail in their web design and social media strategy resulted in a 40% increase in leads.',
    rating: 5
  },
  {
    id: 't2',
    name: 'David Okafor',
    role: 'CEO',
    company: 'Prime Logistics',
    content: 'Professional, creative, and timely. Their branding package gave us exactly the corporate facelift we needed for the international market.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    role: 'Founder',
    company: 'Glow Cosmetics',
    content: 'Their Facebook & IG advertising ROI has been incredible. The video editing team is exceptional at capturing the essence of our products.',
    rating: 5
  }
];
