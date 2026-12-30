import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, Music2, Sparkles, ShieldCheck, ArrowLeft } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, onAuthStateChanged } from 'firebase/auth';

/**
 * Shared Google-only authentication page for Login and Register routes.
 */
const AuthPage = ({ mode = 'login' }) => {
  const navigate = useNavigate();
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const isRegister = mode === 'register';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        navigate('/');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleGoogleAuth = async () => {
    setAuthError('');
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (error) {
      if (error.code !== 'auth/popup-closed-by-user') {
        setAuthError(error.message.replace('Firebase: ', ''));
      }
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-12 pt-8 pb-32 flex flex-col items-center justify-center min-h-[75vh]">
      <div className="w-full max-w-md bg-[#1a1a24]/90 backdrop-blur-2xl border-t border-l border-white/20 border-b border-r border-black/80 rounded-3xl p-8 md:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.9),inset_0_2px_4px_rgba(255,255,255,0.15)] relative overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Ambient decorative glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-space-glow/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/20 blur-3xl rounded-full pointer-events-none" />

        <Link
          to="/"
          className="relative z-10 inline-flex items-center gap-1.5 text-xs font-medium text-white/50 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <div className="relative z-10 text-center mb-8">
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-white/60 text-sm leading-relaxed">
            {isRegister
              ? 'Register with your Google account to unlock full high-fidelity streaming and synced playlists.'
              : 'Log in with your Google account to continue listening across your devices.'}
          </p>
        </div>

        {authError && (
          <div className="relative z-10 mb-5 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center">
            {authError}
          </div>
        )}

        <div className="relative z-10 flex flex-col gap-4">
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={authLoading}
            className="flex items-center justify-center gap-3 w-full bg-white text-black py-3.5 px-5 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.99] transition-all disabled:opacity-50 shadow-[0_0_25px_rgba(255,255,255,0.18)] cursor-pointer"
          >
            {authLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>{isRegister ? 'Register with Google' : 'Log in with Google'}</span>
              </>
            )}
          </button>
        </div>

        <div className="relative z-10 mt-6 text-center text-sm text-white/50">
          {isRegister ? (
            <p>
              Already have an account?{' '}
              <Link to="/login" className="text-white hover:text-space-glow transition-colors font-medium ml-1">
                Log in
              </Link>
            </p>
          ) : (
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="text-white hover:text-space-glow transition-colors font-medium ml-1">
                Register
              </Link>
            </p>
          )}
        </div>

        {/* Feature Highlights */}
        <div className="relative z-10 grid grid-cols-3 gap-2 pt-6 mt-6 border-t border-white/10 text-center">
          <div className="flex flex-col items-center gap-1.5 text-white/60 text-[11px] font-medium">
            <Music2 className="w-4 h-4 text-space-glow" />
            <span>Playlists</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-white/60 text-[11px] font-medium">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Hi-Fi Audio</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-white/60 text-[11px] font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Cloud Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
