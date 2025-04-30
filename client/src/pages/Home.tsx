import Hero from '@/components/home/Hero';
import Features from '@/components/home/Features';
import ContentBrowser from '@/components/home/ContentBrowser';
import DashboardDemo from '@/components/home/DashboardDemo';
import ContentSample from '@/components/home/ContentSample';
import AIFeatures from '@/components/home/AIFeatures';
import Testimonials from '@/components/home/Testimonials';
import CTA from '@/components/home/CTA';
import { useEffect } from 'react';

const Home = () => {
  useEffect(() => {
    document.title = 'EduMap AI - Your Education, Mapped & Personalized';
  }, []);

  return (
    <div className="pt-16">
      <Hero />
      <Features />
      <ContentBrowser />
      <DashboardDemo />
      <ContentSample />
      <AIFeatures />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Home;
