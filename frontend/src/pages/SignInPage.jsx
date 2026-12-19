import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { ASSETS } from '../assets';
import { BrandShieldSvg } from '../components/BrandLogo';

export function SignInPage() {
  const [email, setEmail] = useState('operator@verax-its.in');
  const [password, setPassword] = useState('VeraxGuard2026!');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login({ email, password, remember_me: rememberMe });
      localStorage.setItem('verax_session', JSON.stringify(res));
      navigate('/command-centre');
    } catch (err) {
      setError(err.message || 'Sign in failed');
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface-navy text-on-navy font-body antialiased min-h-screen relative overflow-x-hidden flex flex-col">
      {/* FULL-PAGE HIGHWAY CCTV BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <img
          src={ASSETS.signin_background}
          alt=""
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 bg-surface-navy/75 backdrop-blur-[2px]" />
        <div className="absolute inset-0 ai-scanlines opacity-60" />

        <div className="hidden md:block absolute top-[22%] left-[12%] w-36 h-20 border border-electric-blue/40 rounded-sm">
          <span className="absolute -top-2.5 left-2 px-1.5 py-0.5 rounded-sm bg-surface-navy/85 font-mono text-mono-sm text-electric-blue">
            LANE_01 • 64 km/h
          </span>
          <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-electric-blue" />
        </div>
        <div className="hidden md:block absolute bottom-[26%] left-[24%] w-32 h-16 border border-electric-blue/35 rounded-sm">
          <span className="absolute -top-2.5 left-2 px-1.5 py-0.5 rounded-sm bg-surface-navy/85 font-mono text-mono-sm text-electric-blue">
            TRK_042 • 96%
          </span>
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-success" />
        </div>
        <div className="hidden lg:flex absolute top-[48%] left-[8%] items-center gap-2 px-2.5 py-1 rounded-sm bg-surface-navy/75 border border-electric-blue/30">
          <span className="w-2 h-2 rounded-full bg-electric-blue" />
          <span className="font-mono text-mono-sm text-on-navy-variant">CAM-NH544 • OPTICAL TRACKING</span>
        </div>
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center lg:justify-end px-4 py-8 sm:px-8 lg:pr-20 xl:pr-28">
        <section className="w-full max-w-[440px] glass-login-card rounded-xl p-6 sm:p-8 flex flex-col gap-6" aria-label="Sign In">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-navy/75 border border-electric-blue/30">
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-error" />
                  <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                </span>
                <span className="font-mono text-mono-sm text-electric-blue tracking-wide">AI MONITORING SYSTEM</span>
              </div>
              <span className="font-mono text-mono-sm text-on-navy-variant">v2.4</span>
            </div>

            <Link to="/" className="flex items-center gap-3.5">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-surface-navy/90 border border-electric-blue/40 flex items-center justify-center shadow-sm">
                <BrandShieldSvg size={28} />
              </div>
              <div>
                <div className="font-headline text-headline-md text-on-navy tracking-tight leading-tight">VERAX</div>
                <div className="font-mono text-mono-sm text-on-navy/90 tracking-wider">ROADGUARD AI</div>
              </div>
            </Link>

            <p className="font-body text-table-md text-on-navy/85 border-b border-on-navy/15 pb-4">
              Intelligent Road Safety. Smarter Traffic. Safer Futures.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-lg text-on-navy leading-tight">Welcome Back</h1>
            <p className="font-body text-body-md text-on-navy/90">Sign in to access your intelligent road safety command centre.</p>
          </div>

          {error && (
            <div className="p-3 rounded-md bg-error/90 text-on-error font-body text-table-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-on-navy">Email Address</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">mail</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@verax-its.in"
                  required
                  className="w-full rounded-md bg-surface-container border border-outline pl-10 pr-3.5 py-2.5 text-body-md text-on-surface placeholder-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-on-navy">Password</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">lock</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-md bg-surface-container border border-outline pl-10 pr-11 py-2.5 text-body-md text-on-surface placeholder-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Show or hide password"
                  className="absolute right-3 text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <label className="inline-flex items-center gap-2 text-body-md text-on-navy/90 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-surface-container border-outline text-primary focus:ring-electric-blue"
                />
                <span>Remember Me</span>
              </label>
              <button
                type="button"
                onClick={() => setShowForgot((v) => !v)}
                className="font-label text-label-lg text-on-navy hover:text-electric-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full h-12 rounded-md bg-primary text-on-primary font-label text-title-md hover:opacity-95 transition-opacity duration-state-change flex items-center justify-center gap-2 shadow-sm disabled:opacity-80"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              {loading ? (
                <span className="material-symbols-outlined text-[20px] spinner-icon" aria-hidden="true">progress_activity</span>
              ) : (
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
              )}
            </button>
          </form>

          {showForgot && (
            <div className="p-3 rounded-md bg-surface-navy/85 border border-electric-blue/40 text-on-navy font-body text-table-md">
              Password recovery is managed by your regional traffic authority administrator.
            </div>
          )}

          <footer className="pt-3 border-t border-on-navy/15 flex items-center justify-between gap-2 font-mono text-mono-sm text-on-navy-variant">
            <span>© 2026 VERAX – RoadGuard AI</span>
            <span className="text-electric-blue">SECURE ACCESS</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
