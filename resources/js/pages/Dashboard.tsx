import { Form, usePage } from '@inertiajs/react';

type User = {
    name: string;
    email: string;
};

type PageProps = {
    auth: {
        user: User;
        permissions: string[];
    };
};

export default function Dashboard() {
    const { auth } = usePage<PageProps>().props;

    return (
        <main className='min-h-screen bg-slate-50'>
            <nav className='flex items-center justify-between border-b bg-white px-6 py-4'>
                <span className='font-semibold'>LaravelGo</span>
                <Form action='/logout' method='post'>
                    <button type='submit' className='text-sm font-medium text-slate-700'>Sign out</button>
                </Form>
            </nav>
            <section className='mx-auto max-w-5xl px-6 py-12'>
                <h1 className='text-3xl font-semibold'>Welcome, {auth.user.name}</h1>
                <p className='mt-2 text-slate-600'>{auth.user.email}</p>
            </section>
        </main>
    );
}
