import { Activity, ArrowRight, BriefcaseBusiness, Check, Search, Sparkles, TrendingUp, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WhyCareerly() {
  return <section id="features" className="section-wrap section-pad landing-features bento-features">
    <header className="bento-heading">
      <div className="eyebrow"><span className="eyebrow-line"/>WHY CAREERLY</div>
      <h2>Everything you need to move your <span>career forward.</span></h2>
      <p>One platform. A smarter way to discover opportunities, manage applications, and build your professional future.</p>
    </header>
    <div className="bento-grid">
      <article className="bento-card bento-discover">
        <div className="bento-card-icon"><Search size={20}/></div>
        <div className="bento-copy"><span className="bento-kicker">DISCOVER OPPORTUNITIES</span><h3>Find opportunities that fit your ambition.</h3><p>Explore jobs based on your interests, skills, and career goals.</p><Link to="/jobs" className="bento-link">Explore jobs <ArrowRight size={16}/></Link></div>
        <div className="discover-art" aria-hidden="true"><div className="discover-glow"/><div className="discover-ring ring-one"/><div className="discover-ring ring-two"/><div className="discover-target"><Search size={23}/></div><div className="discover-float discover-float-top"><span><Check size={12}/></span> Your next move</div><div className="discover-float discover-float-bottom"><i/> Career fit <b>Explore</b></div><Sparkles className="discover-spark" size={18}/></div>
      </article>
      <article className="bento-card bento-apply">
        <div className="bento-card-icon"><BriefcaseBusiness size={20}/></div><span className="bento-kicker">EASY APPLICATIONS</span><h3>Apply without the hassle.</h3><p>Discover relevant jobs and manage your applications easily.</p><Link to="/jobs" className="bento-text-link">Browse opportunities <ArrowRight size={15}/></Link><div className="apply-decoration" aria-hidden="true"><span/><span/><span/></div>
      </article>
      <article className="bento-card bento-track">
        <div className="bento-card-icon"><Activity size={20}/></div><span className="bento-kicker">TRACK YOUR PROGRESS</span><h3>Every application, organized.</h3><p>Keep track of your application journey in one place.</p><Link to="/app/status" className="bento-text-link">View application status <ArrowRight size={15}/></Link><div className="track-art" aria-hidden="true"><div className="track-bars"><i/><i/><i/><i/><i/><i/><i/></div><div className="track-line"/></div>
      </article>
      <article className="bento-card bento-profile">
        <div className="bento-card-icon"><UserRound size={20}/><Check className="profile-check" size={11}/></div><span className="bento-kicker">BUILD YOUR PROFILE</span><h3>Let your skills speak.</h3><p>Showcase your qualifications, education, and experience.</p><Link to="/app/profile" className="bento-text-link">Build your profile <ArrowRight size={15}/></Link><div className="profile-orbit" aria-hidden="true"><span/><span/><span/></div>
      </article>
      <article className="bento-card bento-growth">
        <div className="bento-growth-mark"><TrendingUp size={21}/></div><div className="bento-growth-copy"><span className="bento-kicker">CAREER GROWTH</span><h3>Your next chapter starts here.</h3><p>Discover new opportunities and move forward professionally.</p><Link to="/jobs" className="bento-text-link">Find your next step <ArrowRight size={15}/></Link></div><div className="growth-art" aria-hidden="true"><span className="growth-sun"/><div className="growth-path"><i/><i/><i/><i/></div><TrendingUp size={42}/></div>
      </article>
    </div>
  </section>;
}
