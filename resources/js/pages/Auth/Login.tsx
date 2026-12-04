import { Form } from '@inertiajs/react';

type LoginErrors = {
    email?: string;
    password?: string;
};

export default function Login({ errors = {} }: { errors?: LoginErrors }) {
    return (
        <main className='mx-auto flex min-h-screen max-w-md items-center px-6'>
            <Form action='/login' method='post' className='w-full space-y-6'>
                <div>
                    <h1 className='text-3xl font-semibold'>Sign in</h1>
                    <p className='mt-2 text-slate-600'>Access your LaravelGo workspace.</p>
                </div>
                <label className='block'>
                    <span className='mb-2 block text-sm font-medium'>Email</span>
                    <input name='email' type='email' autoComplete='email' className='w-full rounded border px-3 py-2' />
                    {errors.email && <span className='mt-1 block text-sm text-red-600'>{errors.email}</span>}
                </label>
                <label className='block'>
                    <span className='mb-2 block text-sm font-medium'>Password</span>
                    <input name='password' type='password' autoComplete='current-password' className='w-full rounded border px-3 py-2' />
                    {errors.password && <span className='mt-1 block text-sm text-red-600'>{errors.password}</span>}
                </label>
                <label className='flex items-center gap-2 text-sm'>
                    <input name='remember' type='checkbox' value='1' />
                    Remember me
                </label>
                <button type='submit' className='w-full rounded bg-slate-900 px-4 py-2 font-medium text-white'>
                    Sign in
                </button>
            </Form>
        </main>
    );
}
