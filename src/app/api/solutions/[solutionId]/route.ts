import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ solutionId: string }>;
};

// GET /api/solutions/:solutionId - Get a specific solution
export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const session = await auth();
    const { solutionId } = await context.params;
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const solution = await prisma.solution.findFirst({
      where: {
        id: solutionId,
        authorId: session.user.id,
      },
      include: {
        author: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        diagrams: {
          orderBy: { createdAt: "desc" },
        },
        versions: {
          orderBy: { version: "desc" },
          take: 10,
        },
      },
    });

    if (!solution) {
      return NextResponse.json({ error: "Solution not found" }, { status: 404 });
    }

    return NextResponse.json(solution);
  } catch (error) {
    console.error("Error fetching solution:", error);
    return NextResponse.json(
      { error: "Failed to fetch solution" },
      { status: 500 }
    );
  }
}

// PATCH /api/solutions/:solutionId - Update a solution
export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const session = await auth();
    const { solutionId } = await context.params;
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, content, published } = body;

    const solution = await prisma.solution.findFirst({
      where: {
        id: solutionId,
        authorId: session.user.id,
      },
      include: {
        versions: {
          orderBy: { version: "desc" },
          take: 1,
        },
      },
    });

    if (!solution) {
      return NextResponse.json({ error: "Solution not found" }, { status: 404 });
    }

    // Create version if content changed
    if (content && JSON.stringify(content) !== JSON.stringify(solution.content)) {
      const nextVersion = (solution.versions[0]?.version || 0) + 1;
      await prisma.solutionVersion.create({
        data: {
          solutionId: solution.id,
          content: solution.content,
          version: nextVersion,
          message: `Version ${nextVersion}`,
        },
      });
    }

    const updatedSolution = await prisma.solution.update({
      where: { id: solutionId },
      data: {
        ...(title && { title }),
        ...(content && { content }),
        ...(published !== undefined && { published }),
      },
      include: {
        author: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        diagrams: true,
      },
    });

    return NextResponse.json(updatedSolution);
  } catch (error) {
    console.error("Error updating solution:", error);
    return NextResponse.json(
      { error: "Failed to update solution" },
      { status: 500 }
    );
  }
}

// DELETE /api/solutions/:solutionId - Delete a solution
export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const session = await auth();
    const { solutionId } = await context.params;
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const solution = await prisma.solution.findFirst({
      where: {
        id: solutionId,
        authorId: session.user.id,
      },
    });

    if (!solution) {
      return NextResponse.json({ error: "Solution not found" }, { status: 404 });
    }

    await prisma.solution.delete({
      where: { id: solutionId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting solution:", error);
    return NextResponse.json(
      { error: "Failed to delete solution" },
      { status: 500 }
    );
  }
}

