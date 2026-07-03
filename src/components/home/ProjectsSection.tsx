import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { projects } from "@/data/project";

export default function ProjectsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          subtitle="Our Projects"
          title="Execution That Delivers Results"
          description="Explore our work across government, private sector, field operations, and manpower deployment projects."
        />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white"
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
              <div className="p-6">
                <p className="text-sm font-semibold text-blue-700">
                  {project.category}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-900">
                  {project.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/projects">
            View All Projects
          </Button>
        </div>
      </Container>
    </section>
  );
}