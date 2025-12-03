"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Card = {
  id: string;
  title: string;
  description: string | null;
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

type KanbanCardProps = {
  card: Card;
  isDragging?: boolean;
};

const priorityColors = {
  LOW: "bg-slate-500",
  MEDIUM: "bg-blue-500",
  HIGH: "bg-orange-500",
  URGENT: "bg-red-500",
};

export function KanbanCard({ card, isDragging = false }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 
        cursor-grab active:cursor-grabbing
        hover:border-slate-600 transition-all
        ${isDragging ? "shadow-2xl" : "shadow-sm"}
      `}
    >
      {/* Priority indicator */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h4 className="font-medium text-white text-sm line-clamp-2 flex-1">
          {card.title}
        </h4>
        <div
          className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${
            priorityColors[card.priority as keyof typeof priorityColors]
          }`}
          title={`Priority: ${card.priority}`}
        />
      </div>

      {/* Description */}
      {card.description && (
        <p className="text-slate-400 text-xs mb-3 line-clamp-2">
          {card.description}
        </p>
      )}

      {/* Card footer */}
      <div className="flex items-center justify-between gap-2">
        {/* Assignee */}
        {card.assignee ? (
          <div
            className="flex items-center gap-1.5"
            title={card.assignee.name || card.assignee.email}
          >
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white text-[10px] font-medium">
              {(card.assignee.name || card.assignee.email).charAt(0).toUpperCase()}
            </div>
          </div>
        ) : (
          <div className="w-5 h-5 rounded-full bg-slate-700/50 flex items-center justify-center">
            <svg className="w-3 h-3 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        )}

        {/* Due date */}
        {card.dueDate && (
          <div className="flex items-center gap-1 text-[10px] text-slate-500">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(card.dueDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </div>
        )}
      </div>
    </div>
  );
}

