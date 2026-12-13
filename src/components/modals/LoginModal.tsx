import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useUIStore } from '@/store/uiStore';
import { useUserStore } from '@/store/userStore';
import { LogoMark } from '../common/Logo';
import { Modal } from '../common/Overlay';

type Step = 'phone' | 'otp' | 'profile';

/** Phone + OTP login, then a short signup step for new users. All simulated client-side. */
export function LoginModal() {
  const open = useUIStore((s) => s.loginOpen);
  const close = useUIStore((s) => s.closeLogin);
  const afterLogin = useUIStore((s) => s.afterLogin);
  const login = useUserStore((s) => s.login);
  const existing = useUserStore((s) => s.user);
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [timer, setTimer] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setStep('phone');
        setOtp(['', '', '', '']);
        setBusy(false);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (timer <= 0) return;
    const t = setTimeout(() => setTimer((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const phoneValid = /^[6-9]\d{9}$/.test(phone);
  const emailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const finish = (n: string, e: string) => {
    login({ name: n, phone, email: e });
    toast.success(`Welcome${n ? `, ${n.split(' ')[0]}` : ''}! 🥤`, { description: 'You’re logged in to Drinkit.' });
    close();
    if (afterLogin) navigate(afterLogin);
  };

  const sendOtp = () => {
    if (!phoneValid) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setStep('otp');
      setTimer(30);
      toast('OTP sent (demo)', { description: 'Enter any 4 digits to continue.' });
    }, 700);
  };

  const verify = (digits: string[]) => {
    if (digits.some((d) => !d)) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (existing && existing.phone === phone && existing.name) finish(existing.name, existing.email);
      else setStep('profile');
    }, 600);
  };

  const onOtpChange = (i: number, v: string) => {
    const digits = v.replace(/\D/g, '');
    setOtp((prev) => {
      const next = [...prev];
      if (!digits) next[i] = '';
      // Typing replaces the box; pasting several digits fills the following boxes too.
      else digits.split('').slice(0, 4 - i).forEach((d, k) => (next[i + k] = d));
      return next;
    });
    if (digits) otpRefs.current[Math.min(3, i + digits.length)]?.focus();
  };

  // Auto-verify once all four boxes are filled.
  useEffect(() => {
    if (step === 'otp' && !busy && otp.every(Boolean)) verify(otp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp, step]);

  return (
    <Modal open={open} onClose={close} title="Login" className="sm:max-w-md">
      <div className="p-6 pt-8">
        <AnimatePresence mode="wait" initial={false}>
          {step === 'phone' && (
            <motion.div key="phone" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
              <LogoMark className="mx-auto h-16 w-16" />
              <h2 className="mt-4 text-2xl font-extrabold">Every sip, minutes away</h2>
              <p className="mt-1 text-sm text-muted">Log in or sign up with your phone number</p>
              <form
                className="mt-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendOtp();
                }}
              >
                <label className="flex h-12 items-center gap-2 rounded-xl border border-line px-3 text-left focus-within:border-ink/40">
                  <span className="font-bold">+91</span>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    inputMode="numeric"
                    autoFocus
                    placeholder="Enter mobile number"
                    aria-label="Mobile number"
                    className="w-full bg-transparent text-base font-semibold tracking-wide outline-none"
                  />
                </label>
                {phone.length === 10 && !phoneValid && <p className="mt-2 text-left text-xs text-berry">Enter a valid Indian mobile number.</p>}
                <button
                  type="submit"
                  disabled={!phoneValid || busy}
                  className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-fresh font-extrabold text-white transition hover:bg-fresh-dark disabled:bg-line disabled:text-muted"
                >
                  {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Continue'}
                </button>
              </form>
              <p className="mt-4 text-xs text-muted">By continuing, you agree to our Terms of Service & Privacy Policy.</p>
            </motion.div>
          )}

          {step === 'otp' && (
            <motion.div key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button type="button" onClick={() => setStep('phone')} className="mb-3 flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink">
                <ArrowLeft className="h-4 w-4" /> Change number
              </button>
              <h2 className="text-2xl font-extrabold">OTP Verification</h2>
              <p className="mt-1 text-sm text-muted">
                We’ve sent a 4-digit code to <span className="font-bold text-ink">+91 {phone}</span>
              </p>
              <p className="mt-2 rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-ink-soft">Demo mode: enter any 4 digits.</p>
              <div className="mt-5 flex justify-center gap-3">
                {otp.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      otpRefs.current[i] = el;
                    }}
                    value={d}
                    onChange={(e) => onOtpChange(i, e.target.value.slice(d ? 1 : 0) || e.target.value)}
                    onKeyDown={(e) => e.key === 'Backspace' && !otp[i] && i > 0 && otpRefs.current[i - 1]?.focus()}
                    inputMode="numeric"
                    aria-label={`OTP digit ${i + 1}`}
                    autoFocus={i === 0}
                    className="h-14 w-14 rounded-xl border-2 border-line text-center text-2xl font-extrabold outline-none transition focus:border-fresh"
                  />
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between text-sm">
                <button
                  type="button"
                  disabled={timer > 0}
                  onClick={() => {
                    setTimer(30);
                    toast('OTP resent (demo)');
                  }}
                  className="font-bold text-fresh disabled:text-muted"
                >
                  {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
                </button>
                {busy && <Loader2 className="h-5 w-5 animate-spin text-fresh" />}
              </div>
            </motion.div>
          )}

          {step === 'profile' && (
            <motion.form
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim().length >= 2 && emailValid) finish(name.trim(), email.trim());
              }}
            >
              <h2 className="text-2xl font-extrabold">Create your account</h2>
              <p className="mt-1 text-sm text-muted">Just a couple of details so we know who to deliver to.</p>
              <label className="mt-5 block text-sm font-semibold">
                Full name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                  placeholder="e.g. Priya Sharma"
                  className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 font-medium outline-none focus:border-ink/40"
                />
              </label>
              <label className="mt-4 block text-sm font-semibold">
                Email <span className="font-normal text-muted">(optional)</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@example.com"
                  className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 font-medium outline-none focus:border-ink/40"
                />
              </label>
              {!emailValid && <p className="mt-1.5 text-xs text-berry">Please enter a valid email.</p>}
              <button
                type="submit"
                disabled={name.trim().length < 2 || !emailValid}
                className="mt-6 h-12 w-full rounded-xl bg-fresh font-extrabold text-white transition hover:bg-fresh-dark disabled:bg-line disabled:text-muted"
              >
                Sign up & continue
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
}
