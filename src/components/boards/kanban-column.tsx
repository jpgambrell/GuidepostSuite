"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { KanbanCard } from "./kanban-card";
import { CreateCardButton } from "./create-card-button";

type Card = {
  id: string;
  title: string;
  description: string | null;
  position: number;
  priority: string;
  dueDate: Date | null;
  creator: {
    id: string;
    name: string | null;
    email: string;
    avatar: string | null;
  };
  assignee: {
    id: string;
    name: string | null;
    email: string;
    avatar: string | null;
  } | null;
};

type Column = {
  id: string;
  name: string;
  position: number;
  color: string | null;
  cards: Card[];
};

type KanbanColumnProps = {
  column: Column;
  boardId: string;
};

export function KanbanColumn({ column, boardId }: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div className="flex flex-col w-80 flex-shrink-0 bg-slate-900/30 rounded-xl border border-slate-800/50">
      {/* Column Header */}
      <div className="p-4 border-b border-slate-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-white">{column.name}</h3>
            <span className="text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded">
              {column.cards.length}
            </span>
          </div>
          <CreateCardButton columnId={column.id} boardId={boardId} />
        </div>
      </div>

      {/* Cards Container */}
      <div
        ref={setNodeRef}
        className="flex-1 p-3 overflow-y-auto space-y-3 min-h-[200px]"
      >
        <SortableContext
          items={column.cards.map((card) => card.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <KanbanCard key={card.id} card={card} />
          ))}
        </SortableContext>
        
        {column.cards.length === 0 && (
          <div className="flex items-center justify-center h-32 text-slate-600 text-sm">
            Drop cards here
          </div>
        )}
      </div>
    </div>
  );
}

