import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/stories - List all stories for current user
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const stories = await prisma.story.findMany({
      where: {
        authorId: session.user.id,
        ...(status && { status: status as any }),
      },
      include: {
        author: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        epic: true,
        card: true,
        solutions: {
          select: { id: true, title: true, slug: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(stories);
  } catch (error) {
    console.error("Error fetching stories:", error);
    return NextResponse.json(
      { error: "Failed to fetch stories" },
      { status: 500 }
    );
  }
}

// POST /api/stories - Create a new story
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, content, status, priority, points, epicId } = body;

    if (!title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const story = await prisma.story.create({
      data: {
        title,
        content: content || {},
        status: status || "BACKLOG",
        priority: priority || "MEDIUM",
        points: points || null,
        authorId: session.user.id,
        ...(epicId && { epicId }),
      },
      include: {
        author: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        epic: true,
      },
    });

    return NextResponse.json(story, { status: 201 });
  } catch (error) {
    console.error("Error creating story:", error);
    return NextResponse.json(
      { error: "Failed to create story" },
      { status: 500 }
    );
  }
}

