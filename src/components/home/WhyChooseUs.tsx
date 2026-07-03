import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  {
    number: "01",
    title: "Reliable Execution",
    description:
      "We focus on structured planning and dependable on-ground execution to meet project requirements.",
  },
  {
    number: "02",
    title: "Professional Management",
    description:
      "Every project is supported through clear coordination, supervision, and operational management.",
  },
  {
    number: "03",
    title: "Experienced Field Teams",
    description:
      "Our field teams work with responsibility, discipline, and a strong focus on project objectives.",
  },
  {
    number: "04",
    title: "Quality & Compliance",
    description:
      "We work according to defined project standards, requirements, and operational guidelines.",
  },
  {
    number: "05",
    title: "Timely Delivery",
    description:
      "Our execution process is designed to keep operations organized and aligned with project timelines.",
  },
  {
    number: "06",
    title: "End-to-End Support",
    description:
      "From initial coordination to final execution, we provide support throughout the project lifecycle.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-950 py-20 text-white sm:py-24">
      <Container>
        <SectionHeading
          subtitle="Why Choose Us"
          title="Built for Reliable Project Execution"
          description="We combine professional management, field coordination, and responsible execution to support projects from planning to delivery."
          className="[&_h2]:text-white [&_p]:text-gray-400"
        />

        <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.number}
              className="group bg-gray-950 p-7 transition-colors duration-300 hover:bg-gray-900 sm:p-8"
            >
              <span className="text-sm font-bold text-blue-400">
                {reason.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-white">
                {reason.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                {reason.description}
              </p>

              <div className="mt-7 h-px w-10 bg-blue-500 transition-all duration-300 group-hover:w-20" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}