import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, User, Mail, Lock, ShieldAlert, ArrowRight, Layers } from 'lucide-react';
import { UserSession, UserRole } from '../types';
import { supabase } from '../supabaseClient';

interface AccessPortalProps {
  onLoginSuccess: (session: UserSession) => void;
  activeSession: UserSession | null;
  onLogout: () => void;
}

export default function AccessPortal({ onLoginSuccess, activeSession, onLogout }: AccessPortalProps) {
  const [role, setRole] = useState<UserRole>('restaurant');
  const [isRegister, setIsRegister] = useState(false);
  
  // Inputs state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Form requirements unfulfilled: Email and Password are raw mandatory.');
      return;
    }

    if (isRegister && !name) {
      setError('Name is required for registration.');
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        // Sign up with Supabase
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
              role,
            }
          }
        });

        if (signUpError) throw signUpError;
        if (!data.user) throw new Error('Registration failed: Email may already be registered or requires verification. Try logging in directly.');

        if (data.session) {
          onLoginSuccess({
            id: data.user.id,
            role: role,
            name: name,
            email: data.user.email || email,
          });
        } else {
          setError('Registration successful! Please verify your email or log in.');
          setIsRegister(false);
        }
      } else {
        // Sign in with Supabase
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) throw signInError;
        if (!data.user) throw new Error('Login failed.');

        let finalRole = role;
        let finalName = data.user.user_metadata?.name || email.split('@')[0].toUpperCase() + ' ResQ';

        try {
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

          if (profile && !profileError) {
            finalRole = profile.role as UserRole;
            finalName = profile.name;
          }
        } catch (dbErr) {
          console.warn('Profile fetch failed, using metadata values:', dbErr);
        }

        onLoginSuccess({
          id: data.user.id,
          role: finalRole,
          name: finalName,
          email: data.user.email || email,
        });
      }
    } catch (err: any) {
      setError(err.message || 'Connection failure updating security session.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-container" className="w-full max-w-md mx-auto py-12 px-4 text-left relative z-10">
      
      <AnimatePresence mode="wait">
        {activeSession ? (
          /* Profile / Signed in Panel */
          <motion.div
            key="profile-card"
            className="glass-panel p-6 rounded-3xl border-white/5 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-3xl mx-auto mb-4">
              🛡️
            </div>
            
            <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 font-mono">
              Authorized Security Session Active
            </span>
            <h3 className="text-xl font-extrabold text-white mt-2">{activeSession.name}</h3>
            <p className="text-xs text-slate-400 mt-1">{activeSession.email}</p>
            
            <div className="bg-slate-950 p-3 rounded-xl border border-white/5 text-xs font-mono text-slate-450 mt-4 leading-normal">
              <span>Security Access Level: <strong className="text-orange-400 uppercase">{activeSession.role}</strong></span>
              <span className="block mt-0.5 text-[10px] text-slate-500">ID: {activeSession.id}</span>
            </div>

            <button
              onClick={onLogout}
              className="w-full mt-6 py-3 bg-red-500/15 hover:bg-red-500 hover:text-white border border-red-500/30 text-red-400 font-bold text-xs rounded-xl transition-all cursor-pointer uppercase tracking-wider"
            >
              Sign out of Portal
            </button>
          </motion.div>
        ) : (
          /* Auth Form Card */
          <motion.div
            key="auth-card"
            className="glass-panel p-6 rounded-3xl border-white/5"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            <div className="text-center mb-5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-wider mb-3 border border-cyan-500/15 leading-none">
                <Layers className="w-3.5 h-3.5 animate-pulse" />
                <span>Security Gateway Locked</span>
              </span>
              <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-white via-cyan-400 to-emerald-400 bg-clip-text text-transparent mb-0.5">
                ResQMeal
              </h2>
              <span className="block text-[10px] text-cyan-400/80 font-bold tracking-widest uppercase mb-4">
                Saving Food, Feeding Lives
              </span>
              <h3 className="text-[11px] uppercase font-bold text-slate-350 tracking-wider">Partner Authentication</h3>
              <p className="text-slate-400 text-[11px] mt-1 leading-normal">Authenticate credentials to synchronize meal recovery dispatches.</p>
            </div>

            {/* Role Select Matrix */}
            <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-950 rounded-xl mb-5 text-[11px] font-bold">
              <button
                onClick={() => setRole('restaurant')}
                className={`py-2 px-1.5 rounded-lg text-center transition-colors cursor-pointer ${
                  role === 'restaurant' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Kitchen
              </button>
              <button
                onClick={() => setRole('ngo')}
                className={`py-2 px-1.5 rounded-lg text-center transition-colors cursor-pointer ${
                  role === 'ngo' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                NGO Shelter
              </button>
              <button
                onClick={() => setRole('admin')}
                className={`py-2 px-1.5 rounded-lg text-center transition-colors cursor-pointer ${
                  role === 'admin' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Admin
              </button>
            </div>

            {/* Error alerts */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-lg text-xs text-red-300 font-medium mb-4 flex items-start gap-2">
                <ShieldAlert className="w-4.5 h-4.5 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs font-medium">
              
              {isRegister && (
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Establishment Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Sourdough Bakery Room"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 pl-8 text-white focus:outline-none focus:border-cyan-400"
                    />
                    <User className="absolute left-2.5 top-3 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Email Coordinates</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="partner@resqmeal.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 pl-8 text-white focus:outline-none focus:border-cyan-400"
                  />
                  <Mail className="absolute left-2.5 top-3 w-4 h-4 text-slate-500" />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Security Token / Code</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 pl-8 text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                  <Lock className="absolute left-2.5 top-3 w-4 h-4 text-slate-500" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 text-slate-900 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>{loading ? 'Validating Token...' : isRegister ? 'Establish Account' : 'Authenticate Security Token'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="text-center mt-5 pt-4 border-t border-white/5">
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-[11px] text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer"
              >
                {isRegister ? 'Direct login using existing token' : 'Register new humanitarian partner nodes'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
