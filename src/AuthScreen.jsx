import { useState } from 'react';
import { AlertCircle, Eye, EyeOff, Lock, Mail, ShieldCheck, User } from 'lucide-react';

const QUADRANTS = [
  { id: 'nh', label: 'Tense', hint: 'Negative valence, high arousal', bg: '#b8402f', line: 'Stress and worry sit here. Noticing them is the first step to easing them.' },
  { id: 'ph', label: 'Energised', hint: 'Positive valence, high arousal', bg: '#a8650c', line: 'Joy and excitement sit here. A good moment to use your focus.' },
  { id: 'nl', label: 'Low', hint: 'Negative valence, low arousal', bg: '#2f5694', line: 'Tiredness and sadness sit here. A gentle pause can help.' },
  { id: 'pl', label: 'Calm', hint: 'Positive valence, low arousal', bg: '#1f6f6b', line: 'Contentment and ease sit here. Protect this quiet headspace.' },
];

function Emblem({ className = 'size-7' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="14" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M6 18H11L13.8 11.5L17.5 24.5L21 14L23.5 18H30" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Field({ label, icon: Icon, right, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <span className="relative block">
        <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-ink/40" aria-hidden="true" />
        <input
          className="w-full rounded-xl border border-line bg-white py-3 pr-11 pl-11 text-base transition-all duration-200 placeholder:text-ink/35 hover:border-iris/50 focus:border-iris focus:ring-4 focus:ring-iris/15 focus:outline-none"
          {...props}
        />
        {right && <span className="absolute top-1/2 right-2 -translate-y-1/2">{right}</span>}
      </span>
    </label>
  );
}

export default function AuthScreen({ onAuthenticated }) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [quadrant, setQuadrant] = useState(QUADRANTS[3]);

  const [registeredUsers, setRegisteredUsers] = useState([
    { username: 'Aisyah', email: 'aisyah@student.edu.my', password: 'password123' },
  ]);

  const fail = (msg) => {
    setErrorMsg(msg);
    setShakeKey((k) => k + 1);
  };

  const switchMode = (mode) => {
    setAuthMode(mode);
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (authMode === 'signup') {
      if (!username.trim() || !email.trim() || !password.trim()) {
        return fail('Please fill in your username, email address, and password.');
      }
      if (password.length < 6) return fail('Password must be at least 6 characters long.');
      const existing = registeredUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (existing) return fail('An account with this email already exists. Please log in.');

      const newUser = { username: username.trim(), email: email.trim(), password };
      setRegisteredUsers((prev) => [...prev, newUser]);
      onAuthenticated(newUser);
    } else {
      if (!email.trim() || !password.trim()) return fail('Please enter your email address and password.');

      const matched = registeredUsers.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (!matched) {
        const derivedName = email.split('@')[0] || 'User';
        onAuthenticated({
          username: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
          email: email.trim(),
          password,
        });
        return;
      }
      onAuthenticated(matched);
    }
  };

  const isLogin = authMode === 'login';

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel: pick a Valence-Arousal quadrant and the panel recolors */}
      <aside
        className="relative hidden flex-col justify-between overflow-hidden p-10 text-white transition-colors duration-700 lg:flex xl:p-14"
        style={{ backgroundColor: quadrant.bg }}
      >
        <div aria-hidden="true" className="absolute -right-24 -bottom-24 size-96 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute top-1/3 -left-16 size-56 rounded-full bg-white/5" />

        <div className="relative flex items-center gap-3">
          <Emblem className="size-9" />
          <div>
            <span className="block font-display text-2xl leading-none font-bold">Emora</span>
            <span className="text-xs text-white/70">EEG Emotion Recognition System</span>
          </div>
        </div>

        <div className="relative max-w-md">
          <h1 className="font-display text-4xl leading-tight font-bold xl:text-5xl">
            Understand your emotions. Improve your wellbeing.
          </h1>
          <p className="mt-4 text-white/80">
            Pick a quadrant of the Valence–Arousal model to see where your feelings might sit.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5" role="group" aria-label="Valence-Arousal quadrants">
            {QUADRANTS.map((q) => (
              <button
                key={q.id}
                type="button"
                aria-pressed={quadrant.id === q.id}
                onClick={() => setQuadrant(q)}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  quadrant.id === q.id
                    ? 'border-white bg-white text-ink shadow-lg'
                    : 'border-white/30 bg-white/10 hover:bg-white/20'
                }`}
              >
                <span className="block font-display text-lg font-bold">{q.label}</span>
                <span className={`mt-0.5 block text-xs ${quadrant.id === q.id ? 'text-ink/60' : 'text-white/70'}`}>
                  {q.hint}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-5 min-h-12 text-white/90" aria-live="polite">{quadrant.line}</p>
        </div>

        <div className="relative flex items-start gap-2.5 text-sm text-white/75">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-300" aria-hidden="true" />
          <p>Non-diagnostic self-awareness prototype, for educational and personal wellbeing reflection.</p>
        </div>
      </aside>

      {/* Form */}
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-2.5 font-display text-xl font-bold text-iris lg:hidden">
            <Emblem className="size-8" /> Emora
          </div>

          <h2 className="font-display text-3xl font-bold">
            {isLogin ? 'Welcome back' : 'Create your Emora account'}
          </h2>
          <p className="mt-2 text-ink/70">
            {isLogin
              ? 'Enter your email and password to access your dashboard.'
              : 'Register with a username, email address, and password to get started.'}
          </p>

          {errorMsg && (
            <div role="alert" className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {errorMsg}
            </div>
          )}

          <form key={shakeKey} onSubmit={handleSubmit} noValidate className={`mt-6 space-y-5 ${shakeKey ? 'shake' : ''}`}>
            {!isLogin && (
              <Field label="Username" icon={User} type="text" autoComplete="username" placeholder="e.g., Aisyah"
                value={username} onChange={(e) => setUsername(e.target.value)} />
            )}
            <Field label="Email address" icon={Mail} type="email" autoComplete="email" placeholder="name@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)} />
            <Field
              label="Password" icon={Lock} type={showPw ? 'text' : 'password'}
              autoComplete={isLogin ? 'current-password' : 'new-password'} placeholder="At least 6 characters"
              value={password} onChange={(e) => setPassword(e.target.value)}
              right={
                <button type="button" onClick={() => setShowPw((s) => !s)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  className="cursor-pointer rounded-lg p-2 text-ink/50 transition-colors hover:bg-mist hover:text-ink">
                  {showPw ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              }
            />

            <button type="submit"
              className="w-full cursor-pointer rounded-xl bg-iris px-5 py-3.5 font-semibold text-white shadow-lg shadow-iris/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-iris-dark hover:shadow-xl hover:shadow-iris/30 active:translate-y-0">
              {isLogin ? 'Log in' : 'Create account and continue'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-ink/70">
            {isLogin ? 'New to Emora?' : 'Already have an account?'}{' '}
            <button type="button" onClick={() => switchMode(isLogin ? 'signup' : 'login')}
              className="cursor-pointer font-semibold text-iris hover:underline">
              {isLogin ? 'Create an account' : 'Log in'}
            </button>
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm text-ink/60">
            <span>Testing the prototype?</span>
            <button type="button"
              onClick={() => {
                setAuthMode('login');
                setEmail('aisyah@student.edu.my');
                setPassword('password123');
                setErrorMsg('');
              }}
              className="cursor-pointer font-semibold text-iris hover:underline">
              Fill demo credentials
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
