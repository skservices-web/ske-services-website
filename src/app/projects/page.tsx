import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";
import { projects } from "@/data/project";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore project execution, field operations, manpower deployment, and operational work by Shree Krishna Services.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gray-950 py-20 text-white sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
              Our Projects
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Projects Managed with
              <span className="block text-blue-400">
                Professional Execution
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              Explore our work across government projects, private sector
              operations, field execution, and manpower deployment.
            </p>
          </div>
        </Container>
      </section>

      {/* Projects Grid */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            subtitle="Our Work"
            title="Execution Across Projects & Industries"
            description="Our project portfolio represents our focus on structured coordination, field operations, and responsible delivery."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Project Content */}
                <div className="p-7">
                  <p className="text-sm font-semibold text-blue-700">
                    {project.category}
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-gray-900">
                    {project.title}
                  </h2>

                  <p className="mt-4 leading-7 text-gray-600">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Important Temporary Notice */}
          <div className="mt-12 rounded-xl border border-blue-100 bg-blue-50 p-6">
            <p className="text-sm leading-7 text-blue-900">
              Project information and images shown here are currently
              placeholders. Actual completed projects will be added after
              project details, photographs, and publishing approvals are
              confirmed.
            </p>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}