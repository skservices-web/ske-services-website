import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { clients } from "@/data/clients";

export default function ClientsSection() {
  return (
    <section className="border-y border-gray-200 bg-gray-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          subtitle="Our Clients"
          title="Trusted Across Projects & Industries"
          description="We work with organizations that value reliable execution, professional coordination, and responsible project delivery."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {clients.map((client) => (
            <div
              key={client.id}
              className="flex min-h-32 items-center justify-center rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-center text-sm font-semibold text-gray-500">
                {client.name}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-gray-500">
          Actual client names and logos will be displayed after final company
          information and usage approvals are confirmed.
        </p>
      </Container>
    </section>
  );
}