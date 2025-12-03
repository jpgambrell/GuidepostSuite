import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    solutionId: string;
  }>;
};

export default async function SolutionPage({ params }: PageProps) {
  const session = await auth();
  const { solutionId } = await params;
  
  const solution = await prisma.solution.findFirst({
    where: {
      id: solutionId,
      authorId: session!.user!.id,
    },
    include: {
      diagrams: {
        orderBy: { createdAt: "desc" },
      },
      versions: {
        orderBy: { version: "desc" },
        take: 5,
      },
    },
  });

  if (!solution) {
    notFound();
  }

  return (
    <div className="h-[calc(100vh-73px)] flex flex-col">
      {/* Solution Header */}
      <div className="border-b border-slate-800/50 bg-slate-900/30 backdrop-blur-sm px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">{solution.title}</h1>
            <p className="text-slate-400 text-sm mt-1">
              Last updated {new Date(solution.updatedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 text-sm rounded-lg ${
              solution.published 
                ? "bg-green-500/10 text-green-400" 
                : "bg-slate-700 text-slate-400"
            }`}>
              {solution.published ? "Published" : "Draft"}
            </span>
          </div>
        </div>
      </div>

      {/* Solution Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8">
            <div className="prose prose-invert max-w-none">
              <p className="text-slate-400">
                Solution editor coming soon! This will include:
              </p>
              <ul className="text-slate-400">
                <li>Rich text editing with TipTap</li>
                <li>PlantUML diagram integration</li>
                <li>Component, sequence, and class diagrams</li>
                <li>Version history</li>
                <li>Export to PDF/Markdown</li>
              </ul>
              
              {solution.diagrams.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-white mb-4">Diagrams ({solution.diagrams.length})</h3>
                  {solution.diagrams.map((diagram) => (
                    <div key={diagram.id} className="bg-slate-800/50 rounded-lg p-4 mb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">{diagram.name}</p>
                          <p className="text-sm text-slate-500">Type: {diagram.type}</p>
                        </div>
                        <span className="text-xs text-slate-500">
                          {new Date(diagram.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

