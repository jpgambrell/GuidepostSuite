import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// POST /api/cards/move - Move a card to a new position/column
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { cardId, columnId, swimlaneId, position } = body;

    if (!cardId || !columnId || position === undefined) {
      return NextResponse.json(
        { error: "cardId, columnId, and position are required" },
        { status: 400 }
      );
    }

    const card = await prisma.card.findUnique({
      where: { id: cardId },
      include: {
        column: {
          include: {
            board: true,
          },
        },
      },
    });

    if (!card) {
      return NextResponse.json({ error: "Card not found" }, { status: 404 });
    }

    // Verify user owns the board
    if (card.column.board.ownerId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // Update cards in the old column if moving to a new column
    if (card.columnId !== columnId) {
      await prisma.card.updateMany({
        where: {
          columnId: card.columnId,
          position: { gt: card.position },
        },
        data: {
          position: { decrement: 1 },
        },
      });
    }

    // Update cards in the new column
    await prisma.card.updateMany({
      where: {
        columnId,
        position: { gte: position },
        id: { not: cardId },
      },
      data: {
        position: { increment: 1 },
      },
    });

    // Update the moved card
    const updatedCard = await prisma.card.update({
      where: { id: cardId },
      data: {
        columnId,
        swimlaneId: swimlaneId || null,
        position,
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

    return NextResponse.json(updatedCard);
  } catch (error) {
    console.error("Error moving card:", error);
    return NextResponse.json(
      { error: "Failed to move card" },
      { status: 500 }
    );
  }
}

