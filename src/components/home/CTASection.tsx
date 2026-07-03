import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section className="bg-blue-700 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          {/* Left Content */}
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
              Let&apos;s Work Together
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Looking for a Reliable Project Execution Partner?
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
              Connect with Shree Krishna Services to discuss your project,
              field operations, manpower, or execution requirements.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <Button
              href="/contact"
              className="bg-white text-blue-700 hover:bg-gray-100"
            >
              Discuss Your Project
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}