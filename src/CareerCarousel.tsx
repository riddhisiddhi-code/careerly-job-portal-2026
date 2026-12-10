import { useEffect, useRef, useState, type ComponentType, type PointerEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BriefcaseBusiness, Building2, Check, ChevronLeft, ChevronRight, LayoutDashboard, MapPin, Sparkles, TrendingUp, Users } from 'lucide-react';
import { companies, jobs } from './data';

type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  to: string;
  Icon: ComponentType<{ size?: number }>;
};

const slides: Slide[] = [
  { id: 'featured', eyebrow: 'FEATURED OPPORTUNITIES', title: 'Find a role that fits.', description: 'Explore thoughtful openings from teams doing meaningful work.', action: 'Explore jobs', to: '/jobs', Icon: BriefcaseBusiness },
  { id: 'categories', eyebrow: 'POPULAR CATEGORIES', title: 'Make your next move.', description: 'Browse roles across design, engineering, product, marketing, and more.', action: 'Browse categories', to: '/jobs', Icon: LayoutDashboard },
  { id: 'companies', eyebrow: 'COMPANIES TO KNOW', title: 'Meet your future team.', description: 'Get to know the people and companies behind your next opportunity.', action: 'Explore companies', to: '/companies', Icon: Building2 },
  { id: 'remote', eyebrow: 'WORK, YOUR WAY', title: 'Find remote work.', description: 'Discover flexible roles that fit the way you want to work.', action: 'See remote jobs', to: '/jobs?remote=true', Icon: MapPin },
  { id: 'growth', eyebrow: 'YOUR NEXT CHAPTER', title: 'Grow into what’s next.', description: 'Keep your experience, goals, and career story ready for new opportunities.', action: 'Build your profile', to: '/register', Icon: TrendingUp },
  { id: 'recommended', eyebrow: 'A MORE PERSONAL SEARCH', title: 'Find your kind of work.', description: 'Create a profile to make your job search more relevant to you.', action: 'Get started', to: '/register', Icon: Sparkles },
];

function SlideArtwork({ kind }: { kind: Slide['id'] }) {
  if (kind === 'featured') return <div className="carousel-artwork artwork-jobs"><div className="artwork-heading"><span><BriefcaseBusiness size={17}/></span><b>Open opportunities</b></div>{jobs.slice(0, 2).map(job => <div className="artwork-job" key={job.id}><i style={{ background: job.color }}>{job.logo}</i><span><b>{job.title}</b><small>{job.company} · {job.location}</small></span><ArrowRight size={15}/></div>)}{jobs.length === 0 && <p className="artwork-empty">Explore openings from teams that are hiring.</p>}</div>;
  if (kind === 'categories') return <div className="artwork-categories"><div className="artwork-category"><span>✳</span><b>Design</b></div><div className="artwork-category"><span>⌘</span><b>Engineering</b></div><div className="artwork-category"><span>▦</span><b>Product</b></div><div className="artwork-category"><span>◉</span><b>Marketing</b></div></div>;
  if (kind === 'companies') return <div className="artwork-companies">{companies.slice(0, 3).map(company => <div className="artwork-company" key={company.name}><i style={{ background: company.color }}>{company.logo}</i><span><b>{company.name}</b><small>{company.sector}</small></span><ArrowRight size={15}/></div>)}{companies.length === 0 && <div className="artwork-abstract"><Building2 size={38}/><b>Teams building what’s next</b></div>}</div>;
  if (kind === 'remote') return <div className="artwork-remote"><div className="remote-orbit orbit-one"/><div className="remote-orbit orbit-two"/><span className="remote-pin"><MapPin size={31}/></span><div className="remote-chip"><Check size={14}/> Flexible work</div><div className="remote-chip chip-two">Across locations</div></div>;
  if (kind === 'growth') return <div className="artwork-growth"><div className="growth-profile"><span className="growth-avatar"><Users size={22}/></span><span><b>Your career story</b><small>Experience · Skills · Goals</small></span><i><Check size={13}/></i></div><div className="growth-bars"><span/><span/><span/><span/><span/><span/><span/></div><div className="growth-caption"><TrendingUp size={16}/> Ready for your next step</div></div>;
  return <div className="artwork-match"><div className="match-orb"><Sparkles size={28}/></div><b>A search that feels like you.</b><div className="match-tags"><span>Your skills</span><span>Your interests</span><span>Your goals</span></div><div className="match-track"><i/></div></div>;
}

export default function CareerCarousel() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const count = slides.length;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener?.('change', update);
    return () => preference.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (hovered || dragging || reducedMotion) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % count), 4800);
    return () => window.clearInterval(timer);
  }, [hovered, dragging, reducedMotion, count]);

  const shift = (direction: number) => setActive(index => (index + direction + count) % count);
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStart.current = event.clientX;
    dragged.current = false;
    setDragging(true);
    const card = (event.target as HTMLElement).closest<HTMLButtonElement>('.carousel-card');
    (card ?? event.currentTarget).setPointerCapture(event.pointerId);
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    if (Math.abs(distance) > 42) {
      dragged.current = true;
      shift(distance < 0 ? 1 : -1);
    }
    pointerStart.current = null;
    setDragging(false);
  };
  const onPointerCancel = () => { pointerStart.current = null; setDragging(false); };

  return <section className="career-carousel section-wrap section-pad" aria-labelledby="carousel-title">
    <div className="carousel-heading"><div><div className="eyebrow">A CAREERLY PERSPECTIVE</div><h2 id="carousel-title">A better way to find <span>what’s next.</span></h2><p>Explore opportunities and tools for your next career move.</p></div><div className="carousel-controls"><span className="carousel-count" aria-live="polite">{String(active + 1).padStart(2, '0')}<i>/</i>{String(count).padStart(2, '0')}</span><button type="button" className="carousel-arrow" aria-label="Previous card" onClick={() => shift(-1)}><ChevronLeft size={19}/></button><button type="button" className="carousel-arrow" aria-label="Next card" onClick={() => shift(1)}><ChevronRight size={19}/></button></div></div>
    <div className={`carousel-stage${dragging ? ' is-dragging' : ''}`} role="group" aria-roledescription="carousel" aria-label="Careerly highlights" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}>
      {slides.map((slide, index) => {
        let offset = (index - active + count) % count;
        if (offset > count / 2) offset -= count;
        const position = offset === 0 ? 'center' : offset === -1 ? 'left' : offset === 1 ? 'right' : 'hidden';
        const Icon = slide.Icon;
        return <button type="button" className={`carousel-card card-${position}`} key={slide.id} aria-label={`${slide.title}${position === 'center' ? ', selected' : ', select card'}`} aria-current={position === 'center' ? 'true' : undefined} tabIndex={position === 'hidden' ? -1 : 0} onClick={() => { if (dragged.current) { dragged.current = false; return; } if (position === 'center') navigate(slide.to); else setActive(index); }}>
          <span className="carousel-card-icon"><Icon size={19}/></span><span className="carousel-eyebrow">{slide.eyebrow}</span><span className="carousel-card-title">{slide.title}</span><span className="carousel-card-description">{slide.description}</span><SlideArtwork kind={slide.id}/><span className="carousel-card-action">{slide.action}<ArrowRight size={15}/></span>
        </button>;
      })}
    </div>
    <div className="carousel-dots" aria-label="Choose a carousel card">{slides.map((slide, index) => <button type="button" key={slide.id} aria-label={`Show card ${index + 1}: ${slide.title}`} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)}/>)}</div>
  </section>;
}
