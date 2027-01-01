import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import ProjectView from '@/components/ProjectView';
import { getBrand } from '@/lib/brand';
import { getProjectBySlug } from '@/lib/portfolioData';
import { pageMetadata, projectJsonLd } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const brand = await getBrand();
  const shareable = /^\/.*\.(png|jpe?g|webp)$/.test(project.image);
  return pageMetadata(brand, {
    title: `${project.title} - Case Study | ${brand.name}`,
    description: project.description,
    path: `/work/${slug}`,
    image: shareable ? project.image : undefined,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <ProjectView project={project} />
    </>
  );
}
