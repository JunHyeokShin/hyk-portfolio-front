import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";

import { KonamiShortcut } from "@/shared/ui/konami-shortcut";
import { Markdown } from "@/shared/ui/markdown";
import { ScrollToHash } from "@/shared/ui/scroll-to-hash";

import { getProject } from "../api/get-project";

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = await getProject(slug);
    return { title: project.title, description: project.description };
  } catch (error) {
    unstable_rethrow(error);
    return { title: "Error" };
  }
}

export async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);

  return (
    <main>
      <ScrollToHash />
      <KonamiShortcut href={`/projects/${project.slug}/edit`} />
      <Markdown source={project.content} />
    </main>
  );
}
