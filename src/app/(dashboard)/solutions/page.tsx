import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { CreateSolutionButton } from "@/components/solutions/create-solution-button";

export default async function SolutionsPage() {
  const session = await auth();
  
  const solutions = await prisma.solution.findMany({
    where: {
      authorId: session!.user!.id,
    },
    include: {
      _count: {
        select: {
          diagrams: true,
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Solution Documentation</h1>
            <p className="text-slate-400">
              Document architectures with PlantUML diagrams
            </p>
          </div>
          <CreateSolutionButton />
        </div>

        {/* Solutions Grid */}
        {solutions.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-800 mb-4">
              <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No solutions yet</h3>
            <p className="text-slate-500 mb-6">
              Create your first solution document
            </p>
            <CreateSolutionButton variant="large" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution) => (
              <Link
                key={solution.id}
                href={`/solutions/${solution.id}`}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 p-6 hover:border-slate-700 transition-all hover:shadow-lg hover:shadow-slate-900/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                    {solution.title}
                  </h3>
                  {solution.published && (
                    <span className="flex-shrink-0 px-2 py-1 text-xs bg-green-500/10 text-green-400 rounded">
                      Published
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{solution._count.diagrams} diagrams</span>
                  <span>
                    {new Date(solution.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

