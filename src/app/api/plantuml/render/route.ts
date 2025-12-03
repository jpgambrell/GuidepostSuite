import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// POST /api/plantuml/render - Render PlantUML to SVG
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { plantUml } = await request.json();

    if (!plantUml) {
      return NextResponse.json(
        { error: "PlantUML code is required" },
        { status: 400 }
      );
    }

    const plantUmlServer = process.env.PLANTUML_SERVER_URL || "http://plantuml:8080";
    
    // Encode PlantUML for URL
    const encoded = Buffer.from(plantUml).toString("base64");
    const url = `${plantUmlServer}/svg/${encoded}`;

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error("Failed to render diagram");
    }

    const svg = await response.text();

    return NextResponse.json({ svg });
  } catch (error) {
    console.error("Error rendering PlantUML:", error);
    return NextResponse.json(
      { error: "Failed to render diagram" },
      { status: 500 }
    );
  }
}

