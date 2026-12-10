import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Activity, ArrowRight, BriefcaseBusiness, Check, ChevronRight, Search, Send, Trophy, UserRound } from 'lucide-react';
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
        {steps.map(({ number, title, description, Icon, to, action }, index) => <Link to={to} className={`journey-step${active === index ? ' is-active' : ''}`} data-step={index} key={number}>
          <span className="journey-step-icon"><Icon size={20}/></span><span className="journey-step-content"><span className="journey-step-number">STEP {number}</span><b>{title}</b><span className="journey-step-description">{description}</span><span className="journey-step-action">{action}<ArrowRight size={14}/></span></span><ChevronRight className="journey-step-chevron" size={17}/>
        </Link>)}
      </div>
      <aside className="journey-visual" aria-label="Illustration of the Careerly job search journey">
        <div className="journey-visual-wash"/><div className="journey-visual-heading"><span><BriefcaseBusiness size={16}/></span><div><b>Your career journey</b><small>One clear step at a time</small></div><i><Check size={13}/></i></div>
        <div className="journey-visual-map"><div className="journey-map-line"/><div className="journey-map-node node-one"><Search size={16}/></div><div className="journey-map-node node-two"><UserRound size={16}/></div><div className="journey-map-node node-three"><Send size={16}/></div><div className="journey-map-node node-four"><Activity size={16}/></div><div className="journey-map-node node-five"><Trophy size={16}/></div><span className="journey-map-dot dot-a"/><span className="journey-map-dot dot-b"/></div>
        <div className="journey-visual-footer"><span><i/> Your next step is waiting</span><Link to="/jobs">Explore roles <ArrowRight size={14}/></Link></div><span className="journey-visual-orbit orbit-a"/><span className="journey-visual-orbit orbit-b"/>
      </aside>
    </div>
    <div className="journey-cta"><div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h3>Your next chapter starts here.</h3><p>Take the first step towards finding work that moves you.</p></div><Link to="/jobs" className="button button-primary">Explore Opportunities <ArrowRight size={16}/></Link><span className="journey-cta-glow" aria-hidden="true"/></div>
  </section>;
}
