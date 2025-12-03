import Link from "next/link";

type BoardCardProps = {
  board: {
    id: string;
    name: string;
    description: string | null;
    color: string;
    updatedAt: Date;
    _count: {
      columns: number;
    };
  };
};

export function BoardCard({ board }: BoardCardProps) {
  return (
    <Link
      href={`/boards/${board.id}`}
      className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 p-6 hover:border-slate-700 transition-all hover:shadow-lg hover:shadow-slate-900/50"
    >
      {/* Color accent */}
      <div 
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: board.color }}
      />

      {/* Content */}
      <div className="mt-2">
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-400 transition-colors">
          {board.name}
        </h3>
        
        {board.description && (
          <p className="text-slate-400 text-sm mb-4 line-clamp-2">
            {board.description}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{board._count.columns} columns</span>
          <span>
            Updated {new Date(board.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Hover arrow */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}

