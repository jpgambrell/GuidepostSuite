"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { KanbanColumn } from "./kanban-column";
import { KanbanCard } from "./kanban-card";
import { CreateCardButton } from "./create-card-button";
import { useRouter } from "next/navigation";

type Card = {
  id: string;
  title: string;
  description: string | null;
  position: number;
  priority: string;
  dueDate: Date | null;
  columnId: string;
  swimlaneId: string | null;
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

type Board = {
  id: string;
  name: string;
  color: string;
  columns: Column[];
};

export function KanbanBoard({ board: initialBoard }: { board: Board }) {
  const router = useRouter();
  const [board, setBoard] = useState(initialBoard);
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const card = findCard(active.id as string);
    setActiveCard(card);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveCard(null);
      return;
    }

    const activeCard = findCard(active.id as string);
    const overCard = findCard(over.id as string);
    
    if (!activeCard) {
      setActiveCard(null);
      return;
    }

    const activeColumn = findColumnByCardId(active.id as string);
    const overColumn = overCard 
      ? findColumnByCardId(over.id as string)
      : findColumnById(over.id as string);

    if (!activeColumn || !overColumn) {
      setActiveCard(null);
      return;
    }

    // Calculate new position
    const overCards = overColumn.cards;
    const overIndex = overCard ? overCards.findIndex(c => c.id === overCard.id) : overCards.length;

    // Move card in API
    try {
      await fetch("/api/cards/move", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardId: activeCard.id,
          columnId: overColumn.id,
          position: overIndex,
        }),
      });
      
      router.refresh();
    } catch (error) {
      console.error("Error moving card:", error);
    }

    setActiveCard(null);
  };

  const findCard = (cardId: string): Card | undefined => {
    for (const column of board.columns) {
      const card = column.cards.find((c) => c.id === cardId);
      if (card) return card;
    }
  };

  const findColumnByCardId = (cardId: string): Column | undefined => {
    return board.columns.find((column) =>
      column.cards.some((card) => card.id === cardId)
    );
  };

  const findColumnById = (columnId: string): Column | undefined => {
    return board.columns.find((column) => column.id === columnId);
  };

  return (
    <div className="flex-1 overflow-x-auto overflow-y-hidden">
      <div className="h-full p-6">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-6 h-full pb-6">
            <SortableContext
              items={board.columns.map((col) => col.id)}
              strategy={horizontalListSortingStrategy}
            >
              {board.columns.map((column) => (
                <KanbanColumn
                  key={column.id}
                  column={column}
                  boardId={board.id}
                />
              ))}
            </SortableContext>
          </div>

          <DragOverlay>
            {activeCard ? (
              <div className="rotate-3 opacity-80">
                <KanbanCard card={activeCard} isDragging />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
}

