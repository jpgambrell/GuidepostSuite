import Link from "next/link";

const priorityColors = {
  LOW: "bg-slate-500",
  MEDIUM: "bg-blue-500",
  HIGH: "bg-orange-500",
  URGENT: "bg-red-500",
};

type StoryCardProps = {
  story: {
    id: string;
    title: string;
    status: string;
    priority: string;
    points: number | null;
    epic: {
      id: string;
      title: string;
      color: string;
    } | null;
    card: any;
    solutions: Array<{ id: string; title: string }>;
  };
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <Link
      href={`/stories/${story.id}`}
      className="block bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 hover:border-slate-600 transition-all"
    >
      {/* Story header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h4 className="font-medium text-white text-sm line-clamp-2 flex-1">
          {story.title}
        </h4>
        <div
          className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${
            priorityColors[story.priority as keyof typeof priorityColors]
          }`}
          title={`Priority: ${story.priority}`}
        />
      </div>

      {/* Epic badge */}
      {story.epic && (
        <div className="mb-3">
          <span
            className="inline-block px-2 py-1 text-xs rounded"
            style={{
              backgroundColor: `${story.epic.color}20`,
              color: story.epic.color,
            }}
          >
            {story.epic.title}
          </span>
        </div>
      )}

      {/* Story footer */}
      <div className="flex items-center justify-between gap-2">
        {story.points !== null && (
          <span className="text-xs text-slate-500 bg-slate-700/50 px-2 py-1 rounded">
            {story.points} pts
          </span>
        )}
        {story.solutions.length > 0 && (
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {story.solutions.length}
          </span>
        )}
        {story.card && (
          <span className="text-xs text-emerald-500 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            On board
          </span>
        )}
      </div>
    </Link>
  );
}

