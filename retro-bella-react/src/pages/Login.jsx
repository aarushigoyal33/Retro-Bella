// Sign in / Create account with full validation, static CAPTCHA and the loader before going home.
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/Store';
import { Arrow } from '../components/Icons';

const EMAIL = v => !v ? 'Please enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email, e.g. name@example.com.' : '';
const NEW_PASSWORD = v => {
  if (!v) return 'Please create a password.';
  if (v.length < 8) return 'Password must be at least 8 characters.';
  if (/\s/.test(v)) return 'Password cannot contain spaces.';
  if (!/[a-z]/.test(v)) return 'Add at least one lowercase letter.';
  if (!/[A-Z]/.test(v)) return 'Add at least one uppercase letter.';
  if (!/\d/.test(v)) return 'Add at least one number.';
  if (!/[^A-Za-z0-9]/.test(v)) return 'Add at least one special character (e.g. ! @ # $).';
  return '';
};
const CAPTCHA = { signin: '8KQF3M', signup: 'V2LR9Y' };

export default function Login() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get('tab') === 'signup' ? 'signup' : 'signin');
  const [loading, setLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => navigate('/'), 1500);
    return () => clearTimeout(t);
  }, [loading, navigate]);

  const signin = mode === 'signin';
  return (<>
    <div className="grain"></div>
    <div className="auth-wrap">
      <div className="auth-side">
        <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>RETRO <em>BELLA</em></Link>
        <div className="auth-image"><img src="/Images/images/login.png" alt="Retro Bella — editorial portrait" /></div>
        <span className="auth-foot">Est. 2016 — New York / Paris</span>
      </div>

      <div className="auth-form-side">
        <div className="auth-box">
          <span className="label">Welcome</span>
          <h1>{signin ? 'Sign in to your account' : 'Create your account'}</h1>
          <p className="sub">{signin ? 'Access your wishlist, past orders and early drops.' : 'Join the list for early access & city-exclusive drops.'}</p>

          <div className="auth-tabs">
            <button type="button" className={'auth-tab' + (signin ? ' active' : '')} onClick={() => setMode('signin')}>Sign In</button>
            <button type="button" className={'auth-tab' + (!signin ? ' active' : '')} onClick={() => setMode('signup')}>Create Account</button>
          </div>

          {signin ? <SignInForm onDone={() => setLoading('Signing you in…')} />
                  : <SignUpForm onDone={() => setLoading('Creating your account…')} />}

          <div className="auth-divider">or continue with</div>
          <div className="auth-social">
            <button type="button" aria-label="Continue with Google">
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.44a5.5 5.5 0 0 1-2.39 3.6v3h3.87c2.26-2.08 3.57-5.15 3.57-8.79z" /><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.87-3c-1.08.72-2.46 1.15-4.08 1.15-3.13 0-5.78-2.12-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z" /><path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.27a12 12 0 0 0 0 10.78l4-3.1z" /><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4 3.1C6.22 6.87 8.87 4.75 12 4.75z" /></svg>
              Google
            </button>
            <button type="button" aria-label="Continue with Apple">
              <svg width="15" height="16" viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c26.9-32 24.5-61.2 23.7-71.7-23.8 1.4-51.3 16.4-67 34.9-17.4 19.8-27.7 44.3-25.5 71.4 25.6 2 48.9-11 68.8-34.6z" /></svg>
              Apple
            </button>
          </div>

          <p className="auth-switch">
            {signin ? <>New to Retro Bella? <button type="button" onClick={() => setMode('signup')}>Create an account</button></>
                    : <>Already have an account? <button type="button" onClick={() => setMode('signin')}>Sign in</button></>}
          </p>
        </div>
      </div>
    </div>

    {loading && (
      <div className="loader-overlay" style={{ display: 'flex', animation: 'none' }}>
        <div className="loader-logo">RETRO <em>BELLA</em></div>
        <div className="loader-bar-track"><div className="loader-bar-fill" ref={el => el && requestAnimationFrame(() => {
          el.style.animation = 'none'; el.style.transition = 'width 1.3s ease'; el.style.width = '100%';
        })}></div></div>
        <span className="loader-caption">{loading}</span>
      </div>
    )}
  </>);
}

// form state + per-field validation (validate on blur, live once a field is invalid)
function useForm(fields, captcha) {
  const [values, setValues] = useState(() => Object.fromEntries([...Object.keys(fields), 'captcha'].map(k => [k, ''])));
  const [errors, setErrors] = useState({});
  const all = { ...fields, captcha: v => !v ? 'Please enter the code shown above.' : v !== captcha ? 'Code does not match. Type it exactly as shown (case-sensitive).' : '' };
  const val = (k, vs = values) => /password|confirm/i.test(k) ? vs[k] : vs[k].trim();   // passwords are never trimmed
  const run = (k, vs = values) => { const m = all[k](val(k, vs), vs); setErrors(e => ({ ...e, [k]: m })); return !m; };
  const bind = k => ({
    id: k, value: values[k],
    onChange: e => {
      const vs = { ...values, [k]: e.target.value };
      setValues(vs);
      if (errors[k]) run(k, vs);
      if (k === 'password' && vs.confirm && all.confirm) run('confirm', vs);
    },
    onBlur: () => { if (k !== 'captcha' || values[k]) run(k); },
    'aria-invalid': !!errors[k]
  });
  const validateAll = () => {
    const bad = Object.keys(all).filter(k => !run(k));
    if (bad.length) document.getElementById(bad[0])?.focus();
    return !bad.length;
  };
  const setError = (k, m) => { setErrors(e => ({ ...e, [k]: m })); document.getElementById(k)?.focus(); };
  return { values, errors, bind, validateAll, setError };
}

function Field({ f, k, label, type = 'text', hint, ...rest }) {
  return (
    <div className={'auth-field' + (f.errors[k] ? ' invalid' : '')}>
      <label htmlFor={k}>{label}</label>
      <input type={type} {...f.bind(k)} {...rest} />
      {hint && <span className="hint">{hint}</span>}
      <span className="err" role="alert">{f.errors[k]}</span>
    </div>
  );
}

function Captcha({ f, code }) {
  return (
    <div className={'auth-field captcha-field' + (f.errors.captcha ? ' invalid' : '')}>
      <label htmlFor="captcha">Enter the code shown below</label>
      <div className="captcha-box" aria-hidden="true">{[...code].map((c, i) => <span key={i}>{c}</span>)}</div>
      <span className="captcha-hint">Type the 6 characters exactly as shown, case-sensitive.</span>
      <input type="text" maxLength="6" autoComplete="off" placeholder="Enter code" {...f.bind('captcha')} />
      <span className="err" role="alert">{f.errors.captcha}</span>
    </div>
  );
}

function SignInForm({ onDone }) {
  const { login } = useStore();
  const f = useForm({ email: EMAIL, password: v => v ? '' : 'Please enter your password.' }, CAPTCHA.signin);
  const submit = e => {
    e.preventDefault();
    if (!f.validateAll()) return;
    const res = login(f.values.email.trim(), f.values.password);
    if (!res.ok) return f.setError(res.field, res.error);
    onDone();
  };
  return (
    <form className="auth-panel active" onSubmit={submit} noValidate>
      <Field f={f} k="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" />
      <Field f={f} k="password" label="Password" type="password" autoComplete="current-password" placeholder="••••••••" />
      <div className="auth-row">
        <label className="auth-remember"><input type="checkbox" /> Remember me</label>
        <a href="#" onClick={e => { e.preventDefault(); alert('Password reset is not wired up in this demo.'); }}>Forgot password?</a>
      </div>
      <Captcha f={f} code={CAPTCHA.signin} />
      <button type="submit" className="btn-primary auth-submit">Sign In <Arrow /></button>
    </form>
  );
}

function SignUpForm({ onDone }) {
  const { register, emailExists } = useStore();
  const f = useForm({
    name: v => !v ? 'Please enter your full name.' : v.length < 2 ? 'Name must be at least 2 characters.' : !/^[\p{L}][\p{L}\s.'-]*$/u.test(v) ? "Name can only contain letters, spaces, . ' and -" : '',
    email: v => EMAIL(v) || (emailExists(v) ? 'This email is already registered. Please sign in.' : ''),
    password: NEW_PASSWORD,
    confirm: (v, vs) => !v ? 'Please confirm your password.' : v !== vs.password ? 'Passwords do not match.' : ''
  }, CAPTCHA.signup);
  const submit = e => {
    e.preventDefault();
    if (!f.validateAll()) return;
    const res = register(f.values);
    if (!res.ok) return f.setError('email', res.error);
    onDone();
  };
  return (
    <form className="auth-panel active" onSubmit={submit} noValidate>
      <Field f={f} k="name" label="Full name" autoComplete="name" placeholder="Your name" />
      <Field f={f} k="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" />
      <Field f={f} k="password" label="Password" type="password" autoComplete="new-password" placeholder="Create a password"
        hint="At least 8 characters with uppercase, lowercase, a number and a special character." />
      <Field f={f} k="confirm" label="Confirm password" type="password" autoComplete="new-password" placeholder="Re-enter your password" />
      <Captcha f={f} code={CAPTCHA.signup} />
      <button type="submit" className="btn-primary auth-submit">Create Account <Arrow /></button>
    </form>
  );
}
