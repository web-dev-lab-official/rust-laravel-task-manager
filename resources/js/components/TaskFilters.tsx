
import type { Filter } from '../types/task';

interface Props {
    filter: Filter;
    search: string;
    resultCount: number;
    onFilterChange: (filter: Filter) => void;
    onSearchChange: (search: string) => void;
}

const filters: Filter[] = ['all', 'pending', 'completed'];

export default function TaskFilters({
    filter,
    search,
    resultCount,
    onFilterChange,
    onSearchChange,
}: Props) {
    return (
        <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-lg font-bold">Your tasks</h2>

                    <p className="mt-1 text-sm text-slate-500">
                        {resultCount} tasks found
                    </p>
                </div>

                {/* Search tasks by title or description. */}
                <input
                    type="search"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search tasks..."
                    aria-label="Search tasks"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:max-w-xs"
                />
            </div>

            {/* Filter tasks by status. */}
            <div className="mt-5 flex flex-wrap gap-2">
                {filters.map((item) => (
                    <button
                        type="button"
                        key={item}
                        onClick={() => onFilterChange(item)}
                        className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
                            filter === item
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
}
