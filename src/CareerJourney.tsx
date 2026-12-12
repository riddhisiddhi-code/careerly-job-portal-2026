import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Activity, ArrowRight, BriefcaseBusiness, Check, ChevronRight, Search, Send, Sparkles, Trophy, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  { number: '01', title: 'Discover opportunities', description: 'Explore relevant jobs that match your skills, interests, and career ambitions.', Icon: Search, to: '/jobs', action: 'Explore jobs' },
  { number: '02', title: 'Build your profile', description: 'Showcase your education, experience, skills, and professional achievements.', Icon: UserRound, to: '/app/profile', action: 'Create your profile' },
  { number: '03', title: 'Apply with confidence', description: 'Find suitable opportunities and submit your applications easily.', Icon: Send, to: '/jobs', action: 'Find a role' },
  { number: '04', title: 'Track your progress', description: 'Monitor your applications and stay updated throughout your job search.', Icon: Activity, to: '/app/status', action: 'Check your progress' },
  { number: '05', title: 'Move your career forward', description: 'Take the next step towards your professional goals.', Icon: Trophy, to: '/jobs', action: 'See opportunities' },
];

export default function CareerJourney() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.journey-step'));
    if (!items.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.step) || 0);
    }, { threshold: [0.25, 0.5, 0.75], rootMargin: '-12% 0px -28% 0px' });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <section className="career-journey section-wrap section-pad" id="about">
    <div className="journey-heading"><div className="eyebrow"><span className="eyebrow-line"/>THE CAREERLY JOURNEY</div><h2>Your next opportunity,<br/><span>one step at a time.</span></h2><p>From discovering opportunities to managing applications, Careerly makes your job search simpler and more organized.</p></div>
    <div className="journey-layout">
      <div className="journey-steps" style={{ '--journey-progress': `${Math.max(0, active) * 25}%` } as CSSProperties}>
        <span className="journey-flow-ball" aria-hidden="true"/>
        {steps.map(({ number, title, description, Icon, to, action }, index) => <Link to={to} className={`journey-step${active === index ? ' is-active' : ''}`} data-step={index} key={number}>
          <span className="journey-step-icon"><Icon size={20}/></span><span className="journey-step-content"><span className="journey-step-number">STEP {number}</span><b>{title}</b><span className="journey-step-description">{description}</span><span className="journey-step-action">{action}<ArrowRight size={14}/></span></span><ChevronRight className="journey-step-chevron" size={17}/>
        </Link>)}
      </div>
      <aside className="journey-illustration" role="img" aria-label="Illustration of a professional exploring career opportunities">
        <div className="journey-illustration-glow"/>
        <div className="journey-art-orbit journey-art-orbit-one"/><div className="journey-art-orbit journey-art-orbit-two"/>
        <div className="journey-art-card journey-art-card-top"><span><BriefcaseBusiness size={17}/></span><div><b>Career opportunities</b><small>Find your next move</small></div><i><Check size={13}/></i></div>
        <svg className="journey-art-scene" viewBox="0 0 480 430" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs><linearGradient id="journeyDesk" x1="115" y1="282" x2="401" y2="282" gradientUnits="userSpaceOnUse"><stop stopColor="#D9E7FF"/><stop offset="1" stopColor="#BFD3F5"/></linearGradient><linearGradient id="journeyScreen" x1="191" y1="224" x2="325" y2="313" gradientUnits="userSpaceOnUse"><stop stopColor="#F9FCFF"/><stop offset="1" stopColor="#DCE9FF"/></linearGradient><linearGradient id="journeyJacket" x1="202" y1="185" x2="321" y2="295" gradientUnits="userSpaceOnUse"><stop stopColor="#477FE0"/><stop offset="1" stopColor="#2459B9"/></linearGradient></defs>
          <circle cx="248" cy="213" r="161" fill="#EEF5FF"/><circle cx="248" cy="213" r="137" stroke="#D7E5FC" strokeDasharray="4 8"/>
          <path d="M122 341h269" stroke="#B9CCE9" strokeWidth="3" strokeLinecap="round"/><path d="M143 341l-12 32m248-32 12 32" stroke="#B9CCE9" strokeWidth="5" strokeLinecap="round"/>
          <path d="M211 179c-25 9-38 31-38 62v52h147v-57c0-30-20-53-48-60l-61 3Z" fill="url(#journeyJacket)"/>
          <path d="M220 165h37v36c0 10-8 18-18 18s-19-8-19-18v-36Z" fill="#D99D7D"/><circle cx="239" cy="139" r="38" fill="#E8B899"/>
          <path d="M201 143c-7-39 14-63 47-61 29 2 44 23 36 57-9-7-16-18-18-31-13 15-37 23-65 22v13Z" fill="#233453"/>
          <path d="M204 194c-14 3-26 13-31 28l-20 50c-3 8 2 17 11 18 7 1 12-3 15-9l26-40m86-45c13 8 20 19 24 32l12 34c3 8-2 16-10 18-7 2-13-2-16-9l-20-35" stroke="#E8B899" strokeWidth="13" strokeLinecap="round"/>
          <path d="M221 211c11 8 28 8 39 0" stroke="#D9E6FB" strokeWidth="3" strokeLinecap="round"/>
          <path d="M182 234h149v101H182z" fill="#244879"/><path d="M191 242h131v83H191z" fill="url(#journeyScreen)"/><path d="m171 335 18-10h131l17 10c5 3 3 10-3 10H174c-6 0-8-7-3-10Z" fill="url(#journeyDesk)"/>
          <rect x="207" y="255" width="62" height="8" rx="4" fill="#A8C2EF"/><rect x="207" y="272" width="93" height="6" rx="3" fill="#D0DEF4"/><rect x="207" y="286" width="76" height="6" rx="3" fill="#D0DEF4"/><rect x="207" y="302" width="35" height="10" rx="5" fill="#3472D4"/>
          <path d="M359 288v-51m19 51v-76m19 76v-94" stroke="#76A0E5" strokeWidth="12" strokeLinecap="round"/><path d="m353 222 25-23 18 8 23-34" stroke="#2C68C8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d="m411 173 9 0-1 10" stroke="#2C68C8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M99 341h31v-35c0-9-7-16-16-16h-1c-8 0-14 6-14 14v37Z" fill="#9DC6AE"/><path d="M106 304c-16-3-23-14-20-27 14 0 23 7 24 20m-4-2c-2-16 5-26 19-30 5 14 0 25-13 32" fill="#78B08E"/>
          <circle cx="366" cy="111" r="24" fill="#E7F5EC"/><path d="m356 111 7 7 14-15" stroke="#27885A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M114 187l4 9 10 4-10 4-4 10-4-10-9-4 9-4 4-9Z" fill="#83A9E9"/>
        </svg>
        <div className="journey-art-card journey-art-card-bottom"><span><Sparkles size={15}/></span><div><b>One step at a time</b><small>Your next chapter starts here</small></div></div>
      </aside>
    </div>
    <div className="journey-cta"><div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h3>Your next chapter starts here.</h3><p>Take the first step towards finding work that moves you.</p></div><Link to="/jobs" className="button button-primary">Explore Opportunities <ArrowRight size={16}/></Link><span className="journey-cta-glow" aria-hidden="true"/></div>
  </section>;
}
