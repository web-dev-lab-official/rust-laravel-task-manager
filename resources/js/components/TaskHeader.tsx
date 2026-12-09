
interface Props {
    onCreate: () => void;
}

export default function TaskHeader({ onCreate }: Props) {
    return (
        <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
                <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
                        T
                    </span>

                    <span className="text-sm font-bold tracking-wide text-slate-500">
                        TASK MANAGER
                    </span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight">
                    My Tasks
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Organize your work and get things done.
                </p>
            </div>

            <button
                type="button"
                onClick={onCreate}
                className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
                + Create new task
            </button>
        </header>
    );
}
