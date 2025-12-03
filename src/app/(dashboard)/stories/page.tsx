import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { CreateStoryButton } from "@/components/stories/create-story-button";
import { StoryCard } from "@/components/stories/story-card";

export default async function StoriesPage() {
  const session = await auth();
  
  const stories = await prisma.story.findMany({
    where: {
      authorId: session!.user!.id,
    },
    include: {
      epic: true,
      card: {
        include: {
          column: {
            include: {
              board: true,
            },
          },
        },
      },
      solutions: {
        select: { id: true, title: true },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const backlog = stories.filter(s => s.status === "BACKLOG");
  const ready = stories.filter(s => s.status === "READY");
  const inSprint = stories.filter(s => s.status === "IN_SPRINT" || s.status === "IN_PROGRESS");
  const done = stories.filter(s => s.status === "DONE");

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Sprint Stories</h1>
            <p className="text-slate-400">
              Plan sprints and manage your product backlog
            </p>
          </div>
          <CreateStoryButton />
        </div>

        {/* Story Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Backlog */}
          <div className="bg-slate-900/30 rounded-xl border border-slate-800/50 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white">Backlog</h2>
              <span className="text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded">
                {backlog.length}
              </span>
            </div>
            <div className="space-y-3">
              {backlog.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
              {backlog.length === 0 && (
                <p className="text-slate-600 text-sm text-center py-8">No stories</p>
              )}
            </div>
          </div>

          {/* Ready */}
          <div className="bg-slate-900/30 rounded-xl border border-slate-800/50 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white">Ready</h2>
              <span className="text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded">
                {ready.length}
              </span>
            </div>
            <div className="space-y-3">
              {ready.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
              {ready.length === 0 && (
                <p className="text-slate-600 text-sm text-center py-8">No stories</p>
              )}
            </div>
          </div>

          {/* In Sprint */}
          <div className="bg-slate-900/30 rounded-xl border border-slate-800/50 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white">In Sprint</h2>
              <span className="text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded">
                {inSprint.length}
              </span>
            </div>
            <div className="space-y-3">
              {inSprint.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
              {inSprint.length === 0 && (
                <p className="text-slate-600 text-sm text-center py-8">No stories</p>
              )}
            </div>
          </div>

          {/* Done */}
          <div className="bg-slate-900/30 rounded-xl border border-slate-800/50 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white">Done</h2>
              <span className="text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded">
                {done.length}
              </span>
            </div>
            <div className="space-y-3">
              {done.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
              {done.length === 0 && (
                <p className="text-slate-600 text-sm text-center py-8">No stories</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

