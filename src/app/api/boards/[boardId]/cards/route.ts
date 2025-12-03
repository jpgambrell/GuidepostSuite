import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ boardId: string }>;
};

// POST /api/boards/:boardId/cards - Create a new card
export async function POST(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const session = await auth();
    const { boardId } = await context.params;
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, columnId, swimlaneId, priority, dueDate } = body;

    if (!title || !columnId) {
      return NextResponse.json(
        { error: "Title and columnId are required" },
        { status: 400 }
      );
    }

    // Verify the column belongs to this board
    const column = await prisma.column.findFirst({
      where: {
        id: columnId,
        boardId,
      },
    });

    if (!column) {
      return NextResponse.json({ error: "Column not found" }, { status: 404 });
    }

    // Get the next position
    const lastCard = await prisma.card.findFirst({
      where: { columnId },
      orderBy: { position: "desc" },
    });

    const card = await prisma.card.create({
      data: {
        title,
        description,
        columnId,
        swimlaneId: swimlaneId || null,
        priority: priority || "MEDIUM",
        dueDate: dueDate ? new Date(dueDate) : null,
        position: (lastCard?.position ?? -1) + 1,
        creatorId: session.user.id,
      },
      include: {
        creator: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        assignee: {
          select: { id: true, name: true, email: true, avatar: true },
        },
      },
    });

    return NextResponse.json(card, { status: 201 });
  } catch (error) {
    console.error("Error creating card:", error);
    return NextResponse.json(
      { error: "Failed to create card" },
      { status: 500 }
    );
  }
}

