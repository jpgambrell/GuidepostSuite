import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { KanbanBoard } from "@/components/boards/kanban-board";

type PageProps = {
  params: Promise<{
    boardId: string;
  }>;
};

export default async function BoardPage({ params }: PageProps) {
  const session = await auth();
  const { boardId } = await params;
  
  const board = await prisma.board.findFirst({
    where: {
      id: boardId,
      ownerId: session!.user!.id,
    },
    include: {
      columns: {
        orderBy: { position: "asc" },
        include: {
          cards: {
            orderBy: { position: "asc" },
            include: {
              creator: {
                select: { id: true, name: true, email: true, avatar: true },
              },
              assignee: {
                select: { id: true, name: true, email: true, avatar: true },
              },
            },
          },
        },
      },
      swimlanes: {
        orderBy: { position: "asc" },
      },
    },
  });

  if (!board) {
    notFound();
  }

  return (
    <div className="h-[calc(100vh-73px)] flex flex-col">
      {/* Board Header */}
      <div className="border-b border-slate-800/50 bg-slate-900/30 backdrop-blur-sm px-6 py-4">
        <div className="flex items-center gap-4">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: board.color }}
          />
          <div>
            <h1 className="text-2xl font-bold text-white">{board.name}</h1>
            {board.description && (
              <p className="text-slate-400 text-sm mt-1">{board.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <KanbanBoard board={board} />
    </div>
  );
}

