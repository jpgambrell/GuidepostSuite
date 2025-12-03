import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/solutions - List all solutions for current user
export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const solutions = await prisma.solution.findMany({
      where: {
        authorId: session.user.id,
      },
      include: {
        author: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        diagrams: true,
        _count: {
          select: {
            diagrams: true,
            versions: true,
          },
        },
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return NextResponse.json(solutions);
  } catch (error) {
    console.error("Error fetching solutions:", error);
    return NextResponse.json(
      { error: "Failed to fetch solutions" },
      { status: 500 }
    );
  }
}

// POST /api/solutions - Create a new solution
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, content, published } = body;

    if (!title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const solution = await prisma.solution.create({
      data: {
        title,
        slug: `${slug}-${Date.now()}`,
        content: content || {},
        published: published || false,
        authorId: session.user.id,
      },
      include: {
        author: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        diagrams: true,
      },
    });

    return NextResponse.json(solution, { status: 201 });
  } catch (error) {
    console.error("Error creating solution:", error);
    return NextResponse.json(
      { error: "Failed to create solution" },
      { status: 500 }
    );
  }
}

