import {
  Eye,
  Flag,
  HeartHandshake,
  CheckCircle,
  ArrowRight,
  Code2,
} from 'lucide-react';

import Seo from '../components/Seo';
import { banner } from '../data/banners';
import PageHero from '../components/PageHero';
import CTA from '../components/CTA';
import Reveal from '../components/Reveal';

import '../styles/pages.css';
import '../styles/about.css';


const services = [
  {
    number: '01',
    title: 'Web Development',
    text: 'Modern, responsive and professional websites built around your business goals.',
  },
  {
    number: '02',
    title: 'SEO',
    text: 'Improve your online visibility and help customers discover your business.',
  },
  {
    number: '03',
    title: 'Digital Marketing',
    text: 'Reach the right audience with creative and focused digital campaigns.',
  },
  {
    number: '04',
    title: 'Social Media',
    text: 'Build a strong and consistent presence across social media platforms.',
  },
  {
    number: '05',
    title: 'Branding & Design',
    text: 'Create a visual identity that makes your business professional and memorable.',
  },
  {
    number: '06',
    title: 'Digital Strategy',
    text: 'Create a clear digital roadmap connecting your website, marketing and brand.',
  },
];


const pillars = [
  {
    icon: Flag,
    title: 'Our Mission',
    text: 'Help businesses build a strong digital presence through practical and creative solutions.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'Become a trusted digital partner for businesses that want to grow online.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Promise',
    text: 'Clear communication, quality work and long-term support for every client.',
  },
];


export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Senela Digital and how we help businesses grow through web development, SEO, digital marketing and creative solutions."
      />

      {/* HERO */}
      <PageHero
        image={banner('about')}
        title="About Senela Digital"
        crumb="About Us"
        subtitle="Technology, creativity and strategy working together to grow your business."
      />


      {/* =====================================================
          ABOUT BUSINESS
          ===================================================== */}

      <section className="about-main">

        {/* Animated background */}
        <div className="about-orb about-orb--1" />
        <div className="about-orb about-orb--2" />
        <div className="about-grid-bg" />

        <div className="container">

          <div className="about-business">

            {/* LEFT */}
            <Reveal className="about-business__content">

              <span className="about-label">
                ABOUT OUR BUSINESS
              </span>

              <h2>
                We Turn Your
                <span> Digital Ideas </span>
                Into Reality.
              </h2>

              <p className="about-lead">
                Senela Digital helps businesses build a stronger and more
                professional presence online through technology, creativity
                and digital marketing.
              </p>

              <p>
                From websites and SEO to social media and digital strategy,
                we create solutions designed around your business, audience
                and goals.
              </p>


              <div className="about-check-list">

                <div>
                  <CheckCircle />
                  <span>Modern & Responsive Websites</span>
                </div>

                <div>
                  <CheckCircle />
                  <span>Creative Digital Solutions</span>
                </div>

                <div>
                  <CheckCircle />
                  <span>SEO & Online Visibility</span>
                </div>

                <div>
                  <CheckCircle />
                  <span>Business-Focused Strategy</span>
                </div>

              </div>


              <a
                href="/contact"
                className="about-main-button"
              >
                Start Your Project
                <ArrowRight size={18} />
              </a>

            </Reveal>


            {/* RIGHT VISUAL */}
            <Reveal
              className="about-visual"
              delay={0.2}
            >

              <div className="about-image-wrapper">

                <div className="about-image-glow" />

                <img
                  src="https://jmbliss.com/wp-content/uploads/2026/05/4-blog-jmbliss-scaled.png"
                  alt="Senela Digital business solutions"
                />

              </div>


              {/* FLOATING CARD 1 */}
              <div className="about-floating about-floating--one">

                <div className="floating-icon">
                  <Code2 size={18} />
                </div>

                <div>
                  <strong>Digital Solutions</strong>
                  <small>Built for your business</small>
                </div>

              </div>


              {/* FLOATING CARD 2 */}
              <div className="about-floating about-floating--two">

                <strong>360°</strong>

                <span>
                  Digital Growth
                </span>

              </div>


              {/* FLOATING DOTS */}
              <span className="visual-dot visual-dot--1" />
              <span className="visual-dot visual-dot--2" />
              <span className="visual-dot visual-dot--3" />

            </Reveal>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHAT WE DO
          ===================================================== */}

      <section className="services-showcase">

        <div className="container">

          <Reveal>

            <div className="center-heading">

              <span className="about-label">
                WHAT WE DO
              </span>

              <h2>
                Everything Your Business
                <span> Needs Online.</span>
              </h2>

              <p>
                We bring technology, creativity and marketing together to
                create digital solutions that help your business move forward.
              </p>

            </div>

          </Reveal>


          <div className="service-grid">

            {services.map(
              ({ number, title, text }, index) => (

                <Reveal
                  key={number}
                  delay={index * 0.08}
                  className="service-card"
                >

                  <div className="service-card__top">
                    <div className="service-number" aria-hidden="true">
                      {number}
                    </div>
                  </div>

                  <h3>
                    {title}
                  </h3>

                  <p>
                    {text}
                  </p>

                  <div className="service-card__line" />

                  <ArrowRight
                    className="service-arrow"
                    size={18}
                  />

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          OUR APPROACH
          ===================================================== */}

      <section className="approach-section">

        <div className="container">

          <div className="approach-layout">

            <Reveal className="approach-image">

              <img
                src="https://img.magnific.com/premium-photo/bright-idea-driving-business-growth-success_1169301-23635.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Senela Digital strategy"
              />

              <div className="approach-image-label">
                <span />
                Digital Growth
              </div>

            </Reveal>


            <Reveal
              className="approach-content"
              delay={0.15}
            >

              <span className="about-label">
                HOW WE WORK
              </span>

              <h2>
                From Idea
                <span> To Growth.</span>
              </h2>

              <p>
                Every project starts with understanding. We learn about your
                business, identify opportunities and then create a practical
                digital solution.
              </p>


              <div className="process-list">

                <div className="process-item">

                  <div className="process-number">
                    01
                  </div>

                  <div>
                    <h3>Discover</h3>
                    <p>
                      Understand your business and audience.
                    </p>
                  </div>

                </div>


                <div className="process-item">

                  <div className="process-number">
                    02
                  </div>

                  <div>
                    <h3>Plan</h3>
                    <p>
                      Create a clear digital strategy.
                    </p>
                  </div>

                </div>


                <div className="process-item">

                  <div className="process-number">
                    03
                  </div>

                  <div>
                    <h3>Build</h3>
                    <p>
                      Turn ideas into digital experiences.
                    </p>
                  </div>

                </div>


                <div className="process-item">

                  <div className="process-number">
                    04
                  </div>

                  <div>
                    <h3>Grow</h3>
                    <p>
                      Improve and optimize over time.
                    </p>
                  </div>

                </div>

              </div>

            </Reveal>

          </div>

        </div>

      </section>


      {/* =====================================================
          MISSION / VISION / PROMISE
          ===================================================== */}

      <section className="values-section">

        <div className="container">

          <Reveal>

            <div className="center-heading">

              <span className="about-label">
                WHAT DRIVES US
              </span>

              <h2>
                Built Around
                <span> Your Growth.</span>
              </h2>

              <p>
                We believe great digital work comes from trust, creativity
                and a clear understanding of the business behind the brand.
              </p>

            </div>

          </Reveal>


          <div className="values-grid">

            {pillars.map(
              ({ icon: Icon, title, text }, index) => (

                <Reveal
                  key={title}
                  delay={index * 0.12}
                  className="value-card"
                >

                  <div className="value-icon">
                    <Icon size={24} />
                  </div>

                  <span className="value-number">
                    0{index + 1}
                  </span>

                  <h3>
                    {title}
                  </h3>

                  <p>
                    {text}
                  </p>

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>


      <CTA />

    </>
  );
}

