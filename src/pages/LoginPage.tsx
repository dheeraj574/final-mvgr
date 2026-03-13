import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  ArrowRight,
  BookOpen,
  Sparkles,
  BrainCircuit,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const floatingCards = [
  { icon: BrainCircuit, title: 'AI Doubt Solver', subtitle: 'Instant concept help', tone: 'from-cyan-400 to-blue-500' },
  { icon: Trophy, title: 'Exam Mode', subtitle: 'High-yield revision', tone: 'from-amber-400 to-orange-500' },
  { icon: BookOpen, title: 'Smart Library', subtitle: 'Notes, PYQs, PPTs', tone: 'from-emerald-400 to-teal-500' },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const demoEmail = 'demo@pikachuai.edu';
  const demoPassword = 'demo123';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email);
    navigate('/');
  };

  const handleDemoLogin = async () => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    await login(demoEmail);
    navigate('/');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#172554_0%,#0f172a_42%,#020617_100%)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(56,189,248,0.14),transparent_28%,transparent_72%,rgba(250,204,21,0.12))]" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-[120px]" />
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-amber-300/15 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue-500/15 blur-[120px]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 py-10 lg:px-10">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="flex flex-col justify-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 self-start rounded-full border border-white/15 bg-white/8 px-4 py-2 backdrop-blur-xl"
            >
              <img src="/logo.png" alt="Pikachu AI logo" className="h-10 w-10 rounded-2xl object-cover shadow-lg" />
              <div>
                <p className="text-sm font-semibold tracking-[0.24em] text-cyan-100 uppercase">Pikachu AI</p>
                <p className="text-xs text-slate-300">Academic Resource Platform</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-5"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
                <Sparkles size={14} />
                Smarter studying with AI-ranked resources and exam insights
              </p>
              <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                A Resource cockpit for your entire semester.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Search notes, organize PYQs, chat with AI, and enter exam mode from one immersive workspace designed
                for speed, clarity, and momentum.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              {floatingCards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 30, rotateX: -12 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 + index * 0.1 }}
                    whileHover={{ y: -8, rotateX: 8, rotateY: index % 2 === 0 ? 8 : -8 }}
                    className="rounded-[28px] border border-white/12 bg-white/8 p-5 backdrop-blur-2xl"
                    style={{
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 28px 80px rgba(15, 23, 42, 0.35)',
                    }}
                  >
                    <div
                      className={`mb-4 inline-flex rounded-2xl bg-gradient-to-br ${card.tone} p-3 text-slate-950 shadow-xl`}
                      style={{ transform: 'translateZ(28px)' }}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold" style={{ transform: 'translateZ(18px)' }}>
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300" style={{ transform: 'translateZ(12px)' }}>
                      {card.subtitle}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative flex items-center justify-center"
            style={{ perspective: 1800 }}
          >
            <div className="absolute inset-8 rounded-full bg-cyan-400/10 blur-[90px]" />

            <motion.div
              animate={{ rotateY: [8, -8, 8], rotateX: [6, -4, 6] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-cyan-300/20 via-transparent to-amber-200/10 blur-2xl"
                style={{ transform: 'translateZ(-80px) scale(1.05)' }}
              />

              <div
                className="absolute -right-8 top-14 hidden w-44 rounded-[28px] border border-white/12 bg-slate-900/55 p-4 backdrop-blur-2xl md:block"
                style={{ transform: 'translateZ(90px) rotateY(-18deg) rotateX(10deg)' }}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Exam Pulse</p>
                <p className="mt-3 text-3xl font-black text-white">92%</p>
                <p className="mt-2 text-xs text-slate-300">Predicted relevance for this week’s revision stack</p>
              </div>

              {/* <div
                className="absolute -left-10 bottom-12 hidden w-48 rounded-[30px] border border-white/12 bg-slate-900/60 p-5 backdrop-blur-2xl md:block"
                style={{ transform: 'translateZ(80px) rotateY(16deg) rotateX(-8deg)' }}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-amber-100">Live Stack</p>
                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-white/8 px-3 py-2">
                    <p className="text-sm font-semibold">OS Notes</p>
                    <p className="text-xs text-slate-300">Process scheduling</p>
                  </div>
                  <div className="rounded-2xl bg-white/8 px-3 py-2">
                    <p className="text-sm font-semibold">DBMS PYQs</p>
                    <p className="text-xs text-slate-300">Normalization & indexing</p>
                  </div>
                </div>
              </div> */}

              <div
                className="relative overflow-hidden rounded-[36px] border border-white/14 bg-white/10 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.55)] backdrop-blur-3xl sm:p-7"
                style={{ transform: 'translateZ(40px) rotateY(-10deg) rotateX(8deg)' }}
              >
                <div className="absolute right-0 top-0 h-48 w-48 bg-cyan-300/20 blur-[90px]" />
                <div className="absolute bottom-0 left-0 h-40 w-40 bg-amber-300/15 blur-[80px]" />

                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Demo Access</p>
                      <h2 className="mt-2 text-3xl font-black text-white">Launch the platform</h2>
                    </div>
                    <div className="rounded-2xl border border-white/12 bg-white/10 px-3 py-2 text-right">
                      <p className="text-xs text-slate-300">Status</p>
                      <p className="text-sm font-semibold text-emerald-300">Ready</p>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/10 bg-slate-950/35 p-4 text-sm text-slate-200">
                    <p className="font-semibold text-white">Demo account</p>
                    <p className="mt-2">Email: {demoEmail}</p>
                    <p>Password: {demoPassword}</p>
                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      className="mt-4 w-full rounded-2xl bg-white text-slate-950 py-3 font-semibold transition-transform hover:scale-[1.01]"
                    >
                      Continue with Demo Login
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-100">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="email"
                          required
                          className="w-full rounded-2xl border border-white/12 bg-white/8 py-3 pl-12 pr-4 text-white outline-none transition focus:border-cyan-300/70 focus:bg-white/10"
                          placeholder={demoEmail}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-slate-100">Password</label>
                        <button type="button" className="text-xs font-medium text-cyan-200 hover:text-cyan-100">
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="password"
                          required
                          className="w-full rounded-2xl border border-white/12 bg-white/8 py-3 pl-12 pr-4 text-white outline-none transition focus:border-cyan-300/70 focus:bg-white/10"
                          placeholder="Enter any password or use the demo login"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-2xl bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-200 py-3 font-bold text-slate-950 shadow-[0_18px_40px_rgba(125,211,252,0.35)] transition-transform hover:scale-[1.01] flex items-center justify-center gap-2"
                    >
                      Enter Workspace <ArrowRight size={18} />
                    </button>
                  </form>

                  <p className="text-center text-sm text-slate-300">
                    Demo mode is enabled for this project, so no Google account is required.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
