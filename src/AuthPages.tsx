import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Command, Eye, EyeOff } from 'lucide-react';
import { loginDemoAccount, registerDemoAccount } from './services/demoAuth';

type User = { name: string; role: string };
type Props = { setUser: (user: User | null) => void; notify: (message: string) => void };

function AuthFrame({ children }: { children: ReactNode }) {
  return <><header className="topbar"><div className="nav-inner"><Link className="brand" to="/"><span className="brand-mark"><Command size={19}/></span>careerly<span className="brand-dot">.</span></Link><nav className="auth-nav"><Link to="/">Home</Link><Link to="/jobs">Find jobs</Link><Link to="/about">About</Link></nav><Link className="button button-primary button-sm" to="/register">Sign up <ArrowRight size={15}/></Link></div></header>{children}<footer className="auth-footer">&copy; 2026 Careerly &middot; Find work that fits.</footer></>;
}

function PasswordField({ label, name, autoComplete }: { label: string; name: string; autoComplete: string }) {
  const [visible, setVisible] = useState(false);
  return <label className="form-field"><span>{label}</span><span className="password-input"><input className="input-field" name={name} type={visible ? 'text' : 'password'} autoComplete={autoComplete} minLength={8} required/><button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(value => !value)}>{visible ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>;
}

export function LoginPage({ setUser, notify }: Props) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(''); setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const remember = form.get('remember') === 'on';
      const user = await loginDemoAccount(String(form.get('email') || ''), String(form.get('password') || ''), remember);
      sessionStorage.setItem('careerly-remember-session', remember ? 'true' : 'false');
      setUser(user); notify(`Welcome back, ${user.name.split(' ')[0]}!`); navigate(user.role === 'recruiter' ? '/app/recruiter' : '/app');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to sign in. Please try again.'); }
    finally { setBusy(false); }
  };
  return <AuthFrame><main className="auth-page"><div className="auth-aside"><div className="eyebrow">YOUR NEXT CHAPTER</div><h1>Welcome back.</h1><p>Sign in to keep your job search moving.</p><div className="auth-quote"><span>“</span><p>Find work that fits your life, your strengths, and where you want to go.</p><small>Careerly job seeker workspace</small></div></div><form className="auth-card" onSubmit={submit}><div className="auth-card-head"><h2>Log in</h2><p>Enter your details to continue.</p></div><label className="form-field"><span>Email address</span><input className="input-field" name="email" type="email" autoComplete="email" required/></label><PasswordField label="Password" name="password" autoComplete="current-password"/><div className="auth-forgot"><label><input type="checkbox" name="remember"/> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>{error && <p className="auth-error" role="alert">{error}</p>}<button disabled={busy} className="button button-primary button-full">{busy ? 'Signing in…' : 'Login'} <ArrowRight size={16}/></button><div className="auth-switch">Don't have an account? <Link to="/register">Sign up</Link></div><p className="auth-demo-note">Demo authentication is stored on this device. It does not secure production data.</p></form></main></AuthFrame>;
}

export function RegisterPage({ notify }: Pick<Props, 'notify'>) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError('');
    const form = new FormData(event.currentTarget);
    const password = String(form.get('password') || '');
    if (password !== String(form.get('confirmPassword') || '')) { setError('Passwords do not match.'); return; }
    setBusy(true);
    try {
      await registerDemoAccount(String(form.get('name') || ''), String(form.get('email') || ''), password, String(form.get('role') || 'jobseeker') as 'jobseeker' | 'recruiter');
      notify('Account created on this device. Please log in.'); navigate('/login');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to create your account. Please try again.'); }
    finally { setBusy(false); }
  };
  return <AuthFrame><main className="auth-page"><div className="auth-aside"><div className="eyebrow">A BETTER KIND OF CAREER</div><h1>Find work that fits.</h1><p>Create your account and make your next move.</p><div className="auth-quote"><span>“</span><p>Your next chapter starts with one small step.</p><small>Welcome to Careerly</small></div></div><form className="auth-card" onSubmit={submit}><div className="auth-card-head"><h2>Create your account</h2><p>Get closer to work you love.</p></div><label className="form-field"><span>Full name</span><input className="input-field" name="name" autoComplete="name" minLength={2} required/></label><label className="form-field"><span>Email address</span><input className="input-field" name="email" type="email" autoComplete="email" required/></label><label className="form-field"><span>Account type</span><select className="input-field" name="role"><option value="jobseeker">Job seeker</option><option value="recruiter">Recruiter</option></select></label><PasswordField label="Password" name="password" autoComplete="new-password"/><PasswordField label="Confirm password" name="confirmPassword" autoComplete="new-password"/>{error && <p className="auth-error" role="alert">{error}</p>}<button disabled={busy} className="button button-primary button-full">{busy ? 'Creating account…' : 'Sign up'} <ArrowRight size={16}/></button><div className="auth-switch">Already have an account? <Link to="/login">Log in</Link></div><p className="auth-demo-note">Demo accounts are stored locally on this device and are not suitable for production authentication.</p></form></main></AuthFrame>;
}

