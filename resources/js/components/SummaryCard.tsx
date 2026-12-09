
interface Props {
    label: string;
    value: number;
    color: 'indigo' | 'amber' | 'emerald';
}

export default function SummaryCard({ label, value, color }: Props) {
    const colors = {
        indigo: 'bg-indigo-50 text-indigo-600',
        amber: 'bg-amber-50 text-amber-600',
        emerald: 'bg-emerald-50 text-emerald-600',
    };

    const icons = {
        indigo: '▦',
        amber: '◷',
        emerald: '✓',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div
                className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${colors[color]}`}
            >
                {icons[color]}
            </div>

            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
        </div>
    );
}
