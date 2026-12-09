
interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-900">
            <div className="max-w-md text-center">
                <p className="text-6xl font-bold text-indigo-600">
                    {error.status}
                </p>

                <h1 className="mt-4 text-2xl font-bold">
                    Something went wrong
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                    {error.message || 'An unexpected error occurred.'}
                </p>

                <a
                    href="/"
                    className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    Back to tasks
                </a>
            </div>
        </main>
    );
}
