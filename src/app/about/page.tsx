import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Shree Krishna Services and our approach to professional project execution, field operations, and project management.",
};

const values = [
  {
    number: "01",
    title: "Reliability",
    description:
      "We focus on dependable execution and responsible project delivery.",
  },
  {
    number: "02",
    title: "Professionalism",
    description:
      "We maintain structured coordination and professional working standards.",
  },
  {
    number: "03",
    title: "Commitment",
    description:
      "We remain focused on project requirements, quality, and timelines.",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "We turn project requirements into organized on-ground operations.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gray-950 py-20 text-white sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
              About Us
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Professional Execution.
              <span className="block text-blue-400">
                Responsible Delivery.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              Shree Krishna Services supports government organizations and
              private sector companies through professional project execution,
              field operations, and operational coordination.
            </p>
          </div>
        </Container>
      </section>

      {/* Company Overview */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="aspect-[4/3] rounded-2xl bg-gray-100">
              <div className="flex h-full items-center justify-center">
                <p className="text-sm font-medium text-gray-400">
                  Company / Field Image
                </p>
              </div>
            </div>

            <div>
              <SectionHeading
                subtitle="Who We Are"
                title="A Reliable Partner for On-Ground Project Execution"
                description="We help organizations move projects from requirements and planning to structured field execution."
                align="left"
                className="mb-6"
              />

              <div className="space-y-5 leading-8 text-gray-600">
                <p>
                  Shree Krishna Services is focused on executing government and
                  private sector projects through professional coordination,
                  field management, and operational support.
                </p>

                <p>
                  Our work is built around understanding project requirements,
                  organizing resources, coordinating field teams, monitoring
                  operations, and supporting successful project delivery.
                </p>

                <p>
                  We aim to build long-term working relationships through
                  reliability, clear communication, and responsible execution.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                Our Mission
              </p>

              <h2 className="mt-4 text-3xl font-bold text-gray-900">
                Deliver Projects with Responsibility
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                To provide reliable project execution and operational support
                through professional management, strong field coordination,
                and a commitment to project requirements.
              </p>
            </div>

            <div className="rounded-2xl bg-gray-950 p-8 text-white sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                Our Vision
              </p>

              <h2 className="mt-4 text-3xl font-bold">
                Become a Trusted Execution Partner
              </h2>

              <p className="mt-5 leading-8 text-gray-400">
                To build a strong reputation as a dependable project execution
                partner for organizations across government and private
                sectors.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            subtitle="Our Values"
            title="Principles Behind Our Work"
            description="The values that guide our approach to every project and professional relationship."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.number}
                className="rounded-xl border border-gray-200 p-6"
              >
                <span className="text-sm font-bold text-blue-700">
                  {value.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {value.description}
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