import { useEffect } from 'react';
import Seo from '../components/Seo';
import HxHero from '../components/home/HxHero';
import { HxAbout, HxMarquee, HxProcess, HxServices, HxWhy } from '../components/home/HxSections';
import { HxContact, HxFaq, HxTestimonials } from '../components/home/HxEngage';
import '../styles/contact.css';
import '../styles/home-v2.css';

export default function Home() {
  // Lets the shared header and floating buttons switch to the bronze palette on this page only.
  useEffect(() => {
    document.body.classList.add('is-home');
    return () => document.body.classList.remove('is-home');
  }, []);

  return (
    <>
      <Seo description="Senela Digital helps businesses grow with Google Ads, SEO, social media marketing, website development, e-commerce and creative design." />
      <div className="hx">
        <HxHero />
        <HxMarquee />
        <HxAbout />
        <HxServices />
        <HxProcess />
        <HxWhy />
        <HxTestimonials />
        <HxFaq />
        <HxContact />
      </div>
    </>
  );
}
