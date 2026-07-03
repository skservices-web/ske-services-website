import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";
import { clients } from "@/data/clients";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "Organizations and industries supported by Shree Krishna Services through professional project execution and field operations.",
};

export default function ClientsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gray-950 py-20 text-white sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
              Our Clients
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Building Relationships Through
              <span className="block text-blue-400">
                Reliable Execution
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              We support organizations through professional coordination,
              responsible field operations, and dependable project execution.
            </p>
          </div>
        </Container>
      </section>

      {/* Clients Grid */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            subtitle="Organizations We Support"
            title="Working Across Projects & Industries"
            description="Our approach is built around understanding requirements, coordinating operations, and delivering reliable execution support."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((client) => (
              <div
                key={client.id}
                className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                  {String(client.id).padStart(2, "0")}
                </div>

                <h2 className="mt-6 text-lg font-bold text-gray-900">
                  {client.name}
                </h2>
              </div>
            ))}
          </div>

          {/* Temporary Notice */}
          <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-blue-100 bg-blue-50 p-6 text-center">
            <p className="text-sm leading-7 text-blue-900">
              Actual client names and logos will be displayed after company
              details and publishing permissions are confirmed.
            </p>
          </div>
        </Container>
      </section>

      {/* Partnership Section */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                Our Approach
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">
                Focused on Long-Term Professional Relationships
              </h2>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-7">
              <h3 className="text-xl font-bold text-gray-900">
                Clear Communication
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                We maintain structured coordination throughout project
                execution and field operations.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-7">
              <h3 className="text-xl font-bold text-gray-900">
                Responsible Delivery
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                We stay focused on requirements, operational standards, and
                project objectives.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}