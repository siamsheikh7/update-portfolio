
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type VercelProject = {
  id: string;
  name: string;
  framework?: string | null;
  updatedAt?: number;
  targets?: {
    production?: {
      url?: string;
      alias?: string[];
    };
  };
  link?: {
    type?: string;
    org?: string;
    repo?: string;
  } | null;
};

export async function GET() {
  const token = process.env.VERCEL_TOKEN;

  if (!token) {
    return NextResponse.json(
      { error: "Vercel token is not configured." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://api.vercel.com/v9/projects?limit=100",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        next: { revalidate: 300 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Unable to fetch Vercel projects." },
        { status: response.status }
      );
    }

    const data: { projects: VercelProject[] } = await response.json();

    const projects = data.projects.map((project) => {
      const deployment = project.targets?.production;
      const domain = deployment?.alias?.[0];

      const liveUrl = deployment?.url
        ? `https://${deployment.url}`
        : domain
          ? `https://${domain}`
          : null;

      const githubUrl =
        project.link?.type === "github" &&
        project.link.org &&
        project.link.repo
          ? `https://github.com/${project.link.org}/${project.link.repo}`
          : null;

      return {
        id: project.id,
        name: project.name,
        framework: project.framework || "Web Development",
        liveUrl,
        githubUrl,
        updatedAt: project.updatedAt || null,
      };
    });

    return NextResponse.json(
      { projects },
      {
        headers: {
          "Cache-Control": "s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while loading projects." },
      { status: 500 }
    );
  }
}
