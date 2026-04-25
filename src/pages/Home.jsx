import React from 'react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import HighlightSection from '../components/HighlightSection';
import TestimonialCard from '../components/TestimonialCard';
import useScrollReveal from '../hooks/useScrollReveal';

import sarah from '../assets/sarah.png';
import mike from '../assets/mike.png';
import elena from '../assets/elena.png';

const Home = () => {
  useScrollReveal();

  return (
    <>
      <Hero />

      {/* ======= FEATURES ======= */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header" data-reveal>
            <h2 className="section-title">Smarter Fitness &amp; Nutrition</h2>
            <p className="section-subtitle">Unlock your potential with tools designed for efficiency.</p>
          </div>

          <div className="features-grid">
            <FeatureCard
              title="Smart Meal Plans"
              description="Customized nutrition plans that adapt to your daily calorie needs automatically."
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18M3 12h18M3 18h18" />
                  <circle cx="7" cy="6" r="2" fill="currentColor" stroke="none" />
                  <circle cx="7" cy="12" r="2" fill="currentColor" stroke="none" />
                  <circle cx="7" cy="18" r="2" fill="currentColor" stroke="none" />
                </svg>
              }
            />
            <FeatureCard
              title="Workout Tracking"
              description="Log reps, sets, and PRs with our intuitive workout logger designed for gym rats."
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              }
            />
            <FeatureCard
              title="Progress Analytics"
              description="Visualize your body transformation with detailed charts and timeline projections."
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      <HighlightSection />

      {/* ======= SUCCESS STORIES ======= */}
      <section className="testimonials-section" id="about">
        <div className="container">
          <div className="section-header" data-reveal>
            <h2 className="section-title">Success Stories</h2>
          </div>

          <div className="testimonials-grid">
            <TestimonialCard
              name="Sarah Jenkins"
              role="Lost 8kg in 3 months"
              text="The macro tracker is a game changer. I finally understand what my body needs to fuel my workouts."
              img={sarah}
            />
            <TestimonialCard
              name="Mike Ross"
              role="Added 20kg to bench press"
              text="Simple, effective, and straight to the point. The analytics help me break through my plateaus."
              img={mike}
            />
            <TestimonialCard
              name="Elena Rodriguez"
              role="Running first marathon"
              text="It keeps me accountable and organized. The streak feature keeps me motivated throughout the week."
              img={elena}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
