import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";

export default function ServicesSection() {
  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          subtitle="Our Services"
          title="Professional Solutions for Project Execution"
          description="From government contracts to private sector projects, we provide structured support for professional and reliable on-ground execution."
        />

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>

        {/* Bottom Button */}
        <div className="mt-12 flex justify-center">
          <Button href="/services">
            View All Services
          </Button>
        </div>
      </Container>
    </section>
  );
}