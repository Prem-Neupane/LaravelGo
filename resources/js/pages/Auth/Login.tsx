import { Form, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type LoginErrors = { email?: string; password?: string };
type Theme = 'light' | 'dark' | 'system' | 'obsidian';

function Mark() {
    return <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-[#5b5ce2] text-lg font-black text-white shadow-lg shadow-[#5b5ce2]/25'>R</div>;
}

function GoogleIcon() { return <span className='text-[15px] font-bold text-[#4285f4]'>G</span>; }
function FacebookIcon() { return <span className='text-[15px] font-bold text-[#1877f2]'>f</span>; }

export default function Login({ errors = {} }: { errors?: LoginErrors }) {
    const [theme, setTheme] = useState<Theme>('system');

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return (
        <main className='mesh-grid flex min-h-screen flex-col overflow-hidden lg:flex-row'>
            <section className='relative flex min-h-[420px] flex-1 flex-col justify-between overflow-hidden bg-[#151936] px-8 py-8 text-white lg:min-h-screen lg:px-16 lg:py-12'>
                <div className='absolute -right-28 -top-28 h-80 w-80 rounded-full border-[36px] border-[#7f80ff]/20' />
                <div className='absolute -bottom-40 -left-28 h-96 w-96 rounded-full border-[44px] border-[#ffb65c]/10' />
                <div className='relative z-10 flex items-center gap-3'><Mark /><span className='font-display text-xl font-bold tracking-tight'>Keystone</span></div>
                <div className='relative z-10 max-w-xl py-12'>
                    <p className='mb-5 text-xs font-bold uppercase tracking-[.24em] text-[#aeb1ff]'>Access, made intentional</p>
                    <h1 className='font-display text-4xl font-semibold leading-[1.05] tracking-[-.04em] sm:text-6xl'>Your control plane<br /><span className='text-[#aeb1ff]'>for every user.</span></h1>
                    <p className='mt-7 max-w-md text-base leading-7 text-[#b5bbd6]'>A clear, calm foundation for role-based access, permission boundaries, and the people who make your product move.</p>
                    <div className='mt-10 flex items-center gap-3 text-sm text-[#d9dcf1]'><span className='flex -space-x-2'><span className='h-8 w-8 rounded-full border-2 border-[#151936] bg-[#e5a36b]' /><span className='h-8 w-8 rounded-full border-2 border-[#151936] bg-[#7bb4bd]' /><span className='h-8 w-8 rounded-full border-2 border-[#151936] bg-[#c38bb4]' /></span><span>Trusted foundation for your next project</span></div>
                </div>
                <p className='relative z-10 text-xs text-[#858dab]'>© 2026 Keystone Systems · Secure by design</p>
            </section>
            <section className='flex flex-1 items-center justify-center bg-[var(--canvas)] px-6 py-12 sm:px-12 lg:px-16'>
                <div className='w-full max-w-[430px]'>
                    <div className='mb-10 flex items-center justify-between'><div><p className='text-sm font-semibold text-[var(--muted)]'>Welcome back</p><h2 className='mt-2 font-display text-3xl font-bold tracking-[-.04em]'>Sign in to Keystone</h2></div><div className='relative'><label className='sr-only' htmlFor='theme'>Theme</label><select id='theme' value={theme} onChange={(event) => setTheme(event.target.value as Theme)} className='rounded-lg border bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--muted)] outline-none'><option value='system'>System</option><option value='light'>Light</option><option value='dark'>Dark</option><option value='obsidian'>Obsidian</option></select></div></div>
                    <div className='grid grid-cols-2 gap-3'><Link href='/auth/google/redirect' className='flex items-center justify-center gap-2 rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm font-semibold transition hover:border-[var(--accent)]'><GoogleIcon /> Google</Link><Link href='/auth/facebook/redirect' className='flex items-center justify-center gap-2 rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm font-semibold transition hover:border-[var(--accent)]'><FacebookIcon /> Facebook</Link></div>
                    <div className='my-8 flex items-center gap-4 text-xs font-semibold text-[var(--muted)]'><span className='h-px flex-1 bg-[var(--line)]' />OR CONTINUE WITH EMAIL<span className='h-px flex-1 bg-[var(--line)]' /></div>
                    <Form action='/login' method='post' className='space-y-5'>
                        <label className='block'><span className='mb-2 block text-sm font-semibold'>Email address</span><div className='input-shell flex items-center rounded-xl border bg-[var(--surface)] px-4'><span className='mr-3 text-[var(--muted)]'>@</span><input name='email' type='email' autoComplete='email' placeholder='you@company.com' className='w-full bg-transparent py-3 text-sm outline-none placeholder:text-[var(--muted)]' /></div>{errors.email && <span className='mt-2 block text-sm text-red-500'>{errors.email}</span>}</label>
                        <label className='block'><div className='mb-2 flex items-center justify-between'><span className='text-sm font-semibold'>Password</span><a href='#' className='text-xs font-semibold text-[var(--accent)]'>Forgot password?</a></div><div className='input-shell flex items-center rounded-xl border bg-[var(--surface)] px-4'><span className='mr-3 text-[var(--muted)]'>••</span><input name='password' type='password' autoComplete='current-password' placeholder='Enter your password' className='w-full bg-transparent py-3 text-sm outline-none placeholder:text-[var(--muted)]' /></div>{errors.password && <span className='mt-2 block text-sm text-red-500'>{errors.password}</span>}</label>
                        <label className='flex items-center gap-3 text-sm text-[var(--muted)]'><input name='remember' type='checkbox' value='1' className='h-4 w-4 accent-[var(--accent)]' /> Keep me signed in for 30 days</label>
                        <button type='submit' className='w-full rounded-xl bg-[var(--accent)] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-[var(--accent)]/20 transition hover:brightness-110'>Sign in to workspace <span className='ml-1'>→</span></button>
                    </Form>
                    <p className='mt-8 text-center text-xs leading-5 text-[var(--muted)]'>By continuing, you agree to our <a href='#' className='font-semibold text-[var(--ink)]'>Terms of Service</a> and <a href='#' className='font-semibold text-[var(--ink)]'>Privacy Policy</a>.</p>
                </div>
            </section>
        </main>
    );
}
