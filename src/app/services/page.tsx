import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore professional project execution, field operations, manpower solutions, contract execution, and project management services by Shree Krishna Services.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gray-950 py-20 text-white sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
              Our Services
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Complete Support for
              <span className="block text-blue-400">
                Professional Project Execution
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              We provide structured execution, field operations, workforce
              coordination, and project management support for government and
              private sector organizations.
            </p>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            subtitle="What We Do"
            title="Solutions Designed Around Project Requirements"
            description="Our services support organizations through planning, coordination, field operations, and responsible execution."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
                  {String(service.id).padStart(2, "0")}
                </div>

                <h2 className="mt-6 text-2xl font-bold text-gray-900">
                  {service.title}
                </h2>

                <p className="mt-4 leading-7 text-gray-600">
                  {service.description}
                </p>

                <div className="mt-7 h-px w-12 bg-blue-700 transition-all duration-300 group-hover:w-24" />
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            subtitle="Our Process"
            title="From Requirement to Execution"
            description="A structured approach helps us keep project operations organized and focused on delivery."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "We understand the project scope, requirements, timelines, and operational needs.",
              },
              {
                number: "02",
                title: "Plan",
                description:
                  "We organize resources, responsibilities, teams, and execution requirements.",
              },
              {
                number: "03",
                title: "Execute",
                description:
                  "Our teams coordinate and manage on-ground project operations.",
              },
              {
                number: "04",
                title: "Deliver",
                description:
                  "We focus on responsible completion aligned with project requirements.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <span className="text-sm font-bold text-blue-700">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}