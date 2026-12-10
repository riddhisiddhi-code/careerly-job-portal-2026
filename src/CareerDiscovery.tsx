import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BarChart3, Bookmark, BriefcaseBusiness, Clock3, Code2, Database, Megaphone, MapPin, Palette, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { apiConfig } from './config/api';
import { portalService } from './services/portalService';
import type { Job } from './data';
import type { CSSProperties, MouseEvent } from 'react';

type DiscoveryJob = Job & { experience?: string; skills?: string[]; trending?: boolean; createdAt?: string };
type Props = {
  saved: number[];
  setSaved: (value: number[] | ((current: number[]) => number[])) => void;
  notify: (message: string) => void;
};
const categories = [
  { label: 'All Jobs', Icon: BriefcaseBusiness },
  { label: 'Technology', Icon: Code2 },
  { label: 'Design', Icon: Palette },
  { label: 'Marketing', Icon: Megaphone },
  { label: 'Finance', Icon: BarChart3 },
  { label: 'Remote', Icon: Users },
];
const pathways = [
  { title: 'Frontend Developer', category: 'WEB DEVELOPMENT', description: 'Shape intuitive digital products with code.', image: 'photo-1498050108023-c5249f4df085', query: 'Frontend Developer' },
  { title: 'Python Developer', category: 'SOFTWARE ENGINEERING', description: 'Build useful tools, services, and applications.', image: 'photo-1515879218367-8466d910aaa4', query: 'Python Developer' },
  { title: 'Data Analyst', category: 'DATA & INSIGHTS', description: 'Turn information into clear decisions.', image: 'photo-1551288049-bebda4e38f71', query: 'Data Analyst' },
  { title: 'UI/UX Designer', category: 'PRODUCT DESIGN', description: 'Make digital experiences feel effortless.', image: 'photo-1561070791-2526d30994b5', query: 'UI/UX Designer' },
  { title: 'Product Manager', category: 'PRODUCT LEADERSHIP', description: 'Bring people and product ideas together.', image: 'photo-1521737711867-e3b97375f902', query: 'Product Manager' },
  { title: 'Marketing Specialist', category: 'BRAND & GROWTH', description: 'Connect thoughtful products with people.', image: 'photo-1460925895917-afdab827c52f', query: 'Marketing Specialist' },
];
const interests = [
  { label: 'I love coding.', Icon: Code2, paths: ['Frontend Developer', 'Python Developer'] },
  { label: 'I enjoy working with data.', Icon: Database, paths: ['Data Analyst', 'Python Developer'] },
  { label: 'I am creative.', Icon: Palette, paths: ['UI/UX Designer', 'Marketing Specialist'] },
  { label: 'I enjoy management.', Icon: Users, paths: ['Product Manager'] },
  { label: 'I love communication.', Icon: Megaphone, paths: ['Marketing Specialist', 'Product Manager'] },
];

function matchesCategory(job: Job, category: string) {
  const text = `${job.category} ${job.title}`.toLowerCase();
  if (category === 'All Jobs') return true;
  if (category === 'Remote') return /remote/i.test(job.location);
  if (category === 'Technology') return /engineer|technology|developer|software|data|product/i.test(text);
  return text.includes(category.toLowerCase());
}

export default function CareerDiscovery({ saved, setSaved, notify }: Props) {
  const [records, setRecords] = useState<DiscoveryJob[]>([]);
  const [active, setActive] = useState('All Jobs');
  const [interest, setInterest] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (apiConfig.seedDataEnabled) {
      setRecords([]);
      setLoading(false);
      setLoadError(true);
      return;
    }
    let live = true;
    setLoading(true);
    portalService.getJobs().then(data => {
      if (!live) return;
      setRecords(data as DiscoveryJob[]);
      setLoadError(false);
    }).catch(() => {
      if (!live) return;
      setRecords([]);
      setLoadError(true);
    }).finally(() => live && setLoading(false));
    return () => { live = false; };
  }, []);

  const filtered = useMemo(() => records.filter(job => matchesCategory(job, active)), [records, active]);
  const featured = filtered.find(job => job.featured) ?? filtered[0];
  const others = filtered.filter(job => job.id !== featured?.id).slice(0, 4);
  const suggestedPaths = interests.find(item => item.label === interest)?.paths.map(name => pathways.find(path => path.title === name)).filter((path): path is typeof pathways[number] => Boolean(path)) ?? [];
  const toggleSave = async (job: DiscoveryJob) => {
    const wasSaved = saved.includes(job.id);
    try {
      if (apiConfig.seedDataEnabled) {
        setSaved(current => current.includes(job.id) ? current.filter(id => id !== job.id) : [...current, job.id]);
      } else if (wasSaved) {
        await portalService.removeSavedJob(job.id);
        setSaved(current => current.filter(id => id !== job.id));
      } else {
        await portalService.saveJob(job.id);
        setSaved(current => current.includes(job.id) ? current : [...current, job.id]);
      }
      notify(wasSaved ? 'Job removed from saved jobs.' : 'Job saved to your list.');
    } catch {
      notify('Sign in and connect your Careerly account to save jobs.');
    }
  };

  const renderJob = (job: DiscoveryJob, isFeatured = false, index = 0) => <article className={`discovery-job${isFeatured ? ' discovery-job-featured' : ''}`} key={`${active}-${job.id}`} style={{ animationDelay: `${index * 75}ms` }}>
    <div className="discovery-job-top">
      <span className="discovery-company-mark" style={{ background: job.color }}>{job.logo}</span>
      <div className="discovery-job-labels">
        {job.featured && <span className="discovery-badge"><Sparkles size={12}/> Featured</span>}
        {job.trending && <span className="discovery-badge trending">Trending</span>}
        {job.createdAt && Date.now() - new Date(job.createdAt).getTime() < 7 * 86400000 && <span className="discovery-badge recent">Recently posted</span>}
      </div>
      <button type="button" className={`discovery-save${saved.includes(job.id) ? ' is-saved' : ''}`} onClick={() => void toggleSave(job)} aria-label={saved.includes(job.id) ? 'Remove saved job' : 'Save job'}><Bookmark size={17} fill={saved.includes(job.id) ? 'currentColor' : 'none'}/></button>
    </div>
    <div className="discovery-job-title-row"><div><h3>{job.title}</h3><p>{job.company}</p></div>{isFeatured && <span className="discovery-featured-word">Featured role</span>}</div>
    <div className="discovery-job-meta"><span><MapPin size={14}/>{job.location}</span><span><BriefcaseBusiness size={14}/>{job.type}</span><span className="discovery-salary">{job.salary}</span></div>
    {job.experience && <p className="discovery-experience">Experience: {job.experience}</p>}
    {job.skills?.length ? <div className="discovery-skills">{job.skills.slice(0, 4).map(skill => <span key={skill}>{skill}</span>)}</div> : null}
    <div className="discovery-why"><span><Sparkles size={14}/> Why this job?</span><p>This listing is in {job.category} at {job.company}{job.type ? ` and offers ${job.type.toLowerCase()} work` : ''}. Compare its details with your preferences.</p></div>
    <div className="discovery-job-footer"><small><Clock3 size={13}/>{job.posted}</small><Link to={`/jobs/${job.id}`} className="button button-primary">View &amp; apply <ArrowRight size={15}/></Link></div>
  </article>;

  const handleTilt = (event: MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    event.currentTarget.style.setProperty('--path-tilt-x', `${-y * 3}deg`);
    event.currentTarget.style.setProperty('--path-tilt-y', `${x * 3}deg`);
  };
  const resetTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--path-tilt-x', '0deg');
    event.currentTarget.style.setProperty('--path-tilt-y', '0deg');
  };

  const renderPathway = (path: typeof pathways[number], index: number) => <Link to={`/jobs?q=${encodeURIComponent(path.query)}`} className="pathway-photo-card" key={path.title} style={{ '--pathway-image': `url(https://images.unsplash.com/${path.image}?auto=format&fit=crop&w=760&q=76)` } as CSSProperties} onMouseMove={handleTilt} onMouseLeave={resetTilt}>
    <span className="pathway-photo-arrow"><ArrowUpRight size={18}/></span>
    <span className="pathway-photo-category"><i>{String(index + 1).padStart(2, '0')}</i>{path.category}</span>
    <span className="pathway-photo-copy"><b>{path.title}</b><span>{path.description}</span></span>
  </Link>;

  return <section className="discovery-section section-wrap section-pad" id="career-discovery">
    <div className="discovery-heading"><div><div className="eyebrow"><span className="discovery-eyebrow-mark"><Sparkles size={13}/></span>YOUR NEXT MOVE, MADE CLEARER</div><h2>Find work that <span>moves you.</span></h2><p>Explore real opportunities, compare the details, and find a path that fits.</p></div><Link to="/jobs" className="text-link">Explore all jobs <ArrowRight size={16}/></Link></div>
    <div className="discovery-filters" role="tablist" aria-label="Filter opportunities by category">{categories.map(({ label, Icon }) => <button type="button" role="tab" aria-selected={active === label} className={active === label ? 'active' : ''} onClick={() => setActive(label)} key={label}><Icon size={15}/>{label}</button>)}</div>
    {loading && !records.length ? <div className="discovery-empty compact">Loading current opportunities…</div> : filtered.length ? <div className="discovery-layout">
      <div className="discovery-featured-column">{featured && renderJob(featured, true, 0)}</div>
      <div className="discovery-list-column">{others.length ? others.map((job, index) => renderJob(job, false, index + 1)) : <div className="discovery-empty compact">More roles will appear as they’re posted.</div>}</div>
    </div> : <div className="discovery-no-live"><div className="discovery-empty-visual" aria-hidden="true"><div className="discovery-visual-window"><span><i/><i/><i/></span><div className="visual-window-icon"><BriefcaseBusiness size={23}/></div><div className="visual-window-lines"><i/><i/><i/></div></div><span className="visual-spark"><Sparkles size={15}/></span></div><div className="discovery-empty-copy"><span className="eyebrow">A FRESH START IS CLOSE</span><h3>{loadError ? 'Live job listings aren’t connected yet' : 'No opportunities match this filter'}</h3><p>{loadError ? 'Connect the jobs API to show current openings. We don’t show sample listings here.' : 'Try another category, or explore a career path below.'}</p><Link className="button button-primary" to="/jobs">Browse all jobs <ArrowRight size={15}/></Link></div></div>}
    <div className="pathway-explorer"><div className="pathway-explorer-heading"><div><div className="eyebrow">CAREER PATHWAYS</div><h3>Explore a direction</h3><p>Choose a path and see where it can take you.</p></div><span className="pathways-mark"><Sparkles size={18}/></span></div><div className="pathway-photo-grid">{pathways.map(renderPathway)}</div><div className="interest-explorer"><div className="interest-intro"><span className="eyebrow">A LITTLE SELF-DISCOVERY</span><h4>Not sure where to start?</h4><p>Explore career paths that match your interests.</p></div><div className="interest-options">{interests.map(({ label, Icon }) => <button type="button" className={interest === label ? 'active' : ''} aria-pressed={interest === label} onClick={() => setInterest(interest === label ? null : label)} key={label}><Icon size={15}/>{label}</button>)}</div>{interest && <div className="interest-results" aria-live="polite"><span>Paths to explore</span>{suggestedPaths.map(path => path && <Link key={path.title} to={`/jobs?q=${encodeURIComponent(path.query)}`}>{path.title}<ArrowRight size={14}/></Link>)}</div>}</div></div>
  </section>;
}
