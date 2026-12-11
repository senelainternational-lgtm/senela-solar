import Seo from '../components/Seo';
import { banner } from '../data/banners';
import PageHero from '../components/PageHero';
import { siteConfig } from '../data/siteConfig';
import '../styles/pages.css';

// Placeholder legal text. Replace with content reviewed by your legal advisor.
const content = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Information we collect', 'When you submit an enquiry we collect your name, email, phone number, company name and message so we can respond to you.'],
      ['How we use it', 'Your information is used only to reply to your enquiry, provide our services and share relevant updates you ask for. We do not sell your data.'],
      ['Cookies and analytics', 'We may use analytics tools to understand how visitors use this website and improve it. These tools may set cookies in your browser.'],
      ['Contact', `For any privacy questions, email ${siteConfig.email} or call ${siteConfig.phone}.`],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      ['Use of this website', 'The content on this website is for general information about our services. It may change without notice.'],
      ['Services', 'The scope, timelines and fees for each project are agreed in a written proposal before work begins.'],
      ['Intellectual property', 'All branding, text and design on this website belong to Senela Digital unless stated otherwise.'],
      ['Contact', `Questions about these terms can be sent to ${siteConfig.email}.`],
    ],
  },
};

export default function PolicyPage({ type = 'privacy' }) {
  const page = content[type];
  return (
    <>
      <Seo title={page.title} />
      <PageHero image={banner(type)} title={page.title} subtitle={`Last updated: January ${siteConfig.year}`} />
      <section className="section">
        <div className="container policy">
          {page.sections.map(([h, p]) => (
            <div key={h} className="policy__block">
              <h2>{h}</h2>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
