/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MapPin,
  Star,
  ChevronRight,
  Instagram,
  ShieldCheck,
  ArrowRight,
  Dumbbell
} from 'lucide-react';

import {
  BRAND_INFO,
  NAV_LINKS,
  PROGRAMS,
  PERFORMANCE_FEATURES,
  TRAINERS,
  LOCATIONS,
  PRICING_PLANS,
  CONTACT_INFO
} from './constants';

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

/**
 * Navbar component with dynamic glass effect and scroll detection.
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 w-full z-[100] transition-all duration-300 ease-in-out py-8 border-b border-white/10"
      style={{
        background: isScrolled ? 'rgba(0, 0, 0, 0.42)' : 'rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(16px) saturate(180%)',
        WebkitBackdropFilter: 'blur(16px) saturate(180%)',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)',
        backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0))'
      }}
    >
      <div className="container-wide flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold tracking-tighter">{BRAND_INFO.name}</span>
        </div>
        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-[10px] font-bold uppercase tracking-[0.3em] hover:opacity-50 transition-opacity">
              {link.label}
            </a>
          ))}
        </div>
        <a href={`#${BRAND_INFO.join_now_id}`} className="text-[10px] font-bold uppercase tracking-[0.3em] border-b border-white pb-1 hover:opacity-50 transition-opacity">
          Join Now
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for hero text
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.5
      });

      // Parallax effect on hero image
      gsap.to(imageRef.current, {
        scale: 1.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    });
    return () => ctx.revert(); // GSAP Cleanup
  }, []);

  return (
    <section ref={containerRef} id="home" className="relative h-screen flex items-center overflow-hidden">
      <div ref={imageRef} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=1920"
          alt="Performance Gym"
          className="w-full h-full object-cover brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container-wide relative z-10 w-full">
        <div ref={textRef} className="max-w-4xl">
          <h1 className="text-display-xl mb-12">
            TRAIN <br />
            <span className="italic">HARDER.</span>
          </h1>
          <p className="text-brand-gray-400 text-lg md:text-xl max-w-xl font-light leading-relaxed mb-12">
            {BRAND_INFO.hero_description}
          </p>
          <div className="flex items-center gap-8">
            <button className="group flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em]">
              Start Journey <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden md:block">
        <div className="flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full">
          <ShieldCheck className="w-4 h-4 text-brand-accent" />
          <span className="text-[9px] font-bold uppercase tracking-widest">Recognized by Karnataka Gym Association</span>
        </div>
      </div>
    </section>
  );
};

const Classes = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="classes" ref={containerRef} className="section-spacing bg-brand-black">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-12">
          <h2 className="text-display-lg">THE <br /><span className="italic">DISCIPLINES</span></h2>
          <p className="max-w-sm text-brand-gray-400 font-light leading-relaxed">
            Programs created to challenge you, support you, and drive measurable improvement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROGRAMS.map((cls, idx) => (
            <div key={idx} className="group relative h-[70vh] overflow-hidden cursor-pointer">
              <img
                src={cls.image}
                alt={cls.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors duration-500 shadow-inner group-hover:shadow-[0_0_50px_rgba(0,0,0,0.5)_inset]" />
              <div className="absolute bottom-12 left-12 transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="text-4xl font-serif font-bold mb-4">{cls.title}</h3>
                {/* Removed "Explore Program" hover text as requested */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Trainers = () => {
  return (
    <section id="trainers" className="section-spacing bg-brand-gray-900">
      <div className="container-wide">
        <div className="text-center mb-32">
          <h2 className="text-display-lg mb-8">THE <span className="italic">MASTERS</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {TRAINERS.map((trainer, idx) => (
            <div key={idx} className="group">
              <div className="aspect-[3/4] overflow-hidden mb-8 bg-brand-gray-800">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">{trainer.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Locations = () => {
  return (
    <section id="locations" className="section-spacing bg-brand-black">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-display-md mb-12 uppercase">OUR <br /><span className="italic">BRANCHES</span></h2>
            <p className="text-brand-gray-400 font-light leading-relaxed mb-16 max-w-md">
              {BRAND_INFO.locations_intro}
            </p>
            <button className="text-[10px] font-bold uppercase tracking-[0.4em] border-b border-white pb-1 hover:opacity-50 transition-opacity">
              Find Your Branch
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LOCATIONS.map((loc, idx) => (
              <a
                key={idx}
                href={loc.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-gray-900 p-12 border border-white/5 hover:border-brand-accent transition-all duration-500 group block"
              >
                <div className="flex justify-between items-start mb-8">
                  <MapPin className="w-5 h-5 text-brand-accent group-hover:scale-110 transition-transform" />
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-brand-accent text-brand-accent" />
                    <span className="text-[10px] font-bold">{loc.rating}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{BRAND_INFO.name} – {loc.name}</h3>
                <span className="text-[9px] font-bold uppercase tracking-widest text-brand-gray-400 group-hover:text-white transition-colors">Get Directions</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Membership = () => {
  return (
    <section id={BRAND_INFO.join_now_id} className="section-spacing bg-brand-gray-900">
      <div className="container-narrow text-center">
        <h2 className="text-display-lg mb-12 whitespace-normal break-words">
          {BRAND_INFO.join_now_title}
        </h2>
        <p className="text-brand-gray-400 font-light leading-relaxed mb-24 max-w-xl mx-auto">
          You choose the commitment. We deliver the results.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {PRICING_PLANS.map((plan, idx) => (
            <div key={idx} className={`p-12 border ${plan.popular ? 'border-brand-accent bg-brand-accent/5' : 'border-white/5 bg-brand-black'}`}>
              <h3 className="text-xl font-serif font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-12">
                <span className="text-3xl font-serif font-bold">₹{plan.price}</span>
                <span className="text-brand-gray-400 text-[9px] uppercase tracking-widest">{plan.duration}</span>
              </div>
              <ul className="space-y-4 mb-12">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-[10px] text-brand-gray-400 uppercase tracking-widest flex items-center gap-3">
                    <ChevronRight className="w-3 h-3 text-brand-accent" /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-5 text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-500 ${plan.popular ? 'bg-brand-accent text-white' : 'bg-white text-brand-black hover:bg-brand-accent hover:text-white'}`}>
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-brand-black border-t border-white/5 pt-32 pb-16">
    <div className="container-wide">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-32">
        <div className="col-span-1 md:col-span-2">
          <span className="font-serif text-3xl font-bold tracking-tighter mb-8 block">{BRAND_INFO.name}</span>
          <p className="text-brand-gray-400 max-w-sm font-light leading-relaxed mb-12">
            {BRAND_INFO.tagline}
          </p>
          <div className="flex gap-10">
            <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="text-brand-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>
        <div>
          <h4 className="font-serif text-lg font-bold mb-10 uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-6 text-[10px] text-brand-gray-400 font-bold uppercase tracking-[0.2em]">
            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#classes" className="hover:text-white transition-colors">Classes</a></li>
            <li><a href="#trainers" className="hover:text-white transition-colors">Trainers</a></li>
            <li><a href="#locations" className="hover:text-white transition-colors">Locations</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg font-bold mb-10 uppercase tracking-widest">Connect</h4>
          <ul className="space-y-6 text-[10px] text-brand-gray-400 font-bold uppercase tracking-[0.2em]">
            <li><a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a></li>
            <li><a href={CONTACT_INFO.phone_link} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a></li>
            <li>{CONTACT_INFO.address}</li>
          </ul>
        </div>
      </div>
      <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] text-brand-gray-400 uppercase tracking-[0.3em] font-bold">
        <p>© {new Date().getFullYear()} {BRAND_INFO.name}.</p>
        <div className="flex gap-12">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

const Performance = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const dumbbellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Rotating/falling dumbbell animation on scroll
      gsap.to(dumbbellRef.current, {
        rotation: 360,
        y: 200,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });
    });
    return () => ctx.revert(); // GSAP Cleanup
  }, []);

  return (
    <section ref={sectionRef} className="section-spacing bg-brand-black overflow-hidden">
      <div className="container-wide relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-display-md mb-12">ENGINEERED <br /><span className="italic text-brand-gray-400">FOR POWER</span></h2>
            <p className="text-brand-gray-400 font-light leading-relaxed max-w-md mb-12">
              {BRAND_INFO.performance_description}
            </p>
            <ul className="space-y-6">
              {PERFORMANCE_FEATURES.map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em]">
                  <div className="w-1 h-1 bg-brand-accent" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2 flex justify-center relative">
            <div ref={dumbbellRef} className="text-brand-white/5">
              <Dumbbell size={400} strokeWidth={0.5} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase tracking-[1em] text-brand-accent">Performance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="bg-brand-black min-h-screen">
      <Navbar />
      <Hero />
      <Performance />
      <Classes />
      <Trainers />
      <Locations />
      <Membership />
      <Footer />
    </div>
  );
}


